import { expect, test } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { open, pixel } from './helpers.js'

/*
 * The Mac's menu and Spotlight in light (docs/controls.md §4). Failure cases, written before the
 * change: over a flat colour, the glass's face is not the light menu's measured tone,
 * T(Y) + 0.6·(C − Y) with T = 145.4 + 0.486·Y − 0.000213·Y² (within 8 levels), as it was with the
 * dark one's ratio of 1.86 (far more vivid over a saturated wallpaper); or the dark one is not
 * its measured 0.88 (tests/gain.spec.ts). What is read is written as the test's output
 * (tone.json).
 */
test('the Mac menu and Spotlight in light take the measured light tone', async ({ page }) => {
  const backdrop = [60, 160, 60] as const
  const y = 0.2126 * backdrop[0] + 0.7152 * backdrop[1] + 0.0722 * backdrop[2]
  const light = 145.4 + 0.486 * y - 0.000213 * y * y
  const expected = backdrop.map((c) => Math.min(255, Math.max(0, light + 0.6 * (c - y))))
  const read: Record<string, unknown> = { expected }
  for (const role of ['palette', 'menu'] as const) {
    await open(page, 'roles', { platform: 'macos', extra: `rgb=${backdrop.join(',')}` })
    const tile = page.getByTestId(role)
    await expect(tile).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
    await page.waitForTimeout(900)
    const box = (await tile.boundingBox())!
    const face = await pixel(page, box.x + box.width / 2, box.y + box.height / 2)
    read[role] = face
    for (const [k, value] of face.entries()) expect(Math.abs(value - expected[k]!)).toBeLessThan(8)
  }
  // Dark: T = 33.3 + 0.992·Y − 0.00233·Y², the colour 0.88 of the backdrop's.
  const dark = 33.3 + 0.992 * y - 0.00233 * y * y
  const darkExpected = backdrop.map((c) => Math.min(255, Math.max(0, dark + 0.88 * (c - y))))
  await open(page, 'roles', {
    platform: 'macos',
    theme: 'dark',
    extra: `rgb=${backdrop.join(',')}`,
  })
  const tile = page.getByTestId('palette')
  await expect(tile).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  await page.waitForTimeout(900)
  const box = (await tile.boundingBox())!
  const face = await pixel(page, box.x + box.width / 2, box.y + box.height / 2)
  read.dark = { face, expected: darkExpected }
  for (const [k, value] of face.entries())
    expect(Math.abs(value - darkExpected[k]!)).toBeLessThan(8)
  await writeFile(test.info().outputPath('tone.json'), JSON.stringify(read, null, 2) + '\n')
})
