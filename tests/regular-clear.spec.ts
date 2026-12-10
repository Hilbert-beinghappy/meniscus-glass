import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { open, pixel } from './helpers.js'

/*
 * iOS's platter in the dark, and Apple's clear glass, against the platform's own (scripts/native-ab,
 * iOS 27.2 at 3x and macOS 27.0 at 1x, SwiftUI's `.glassEffect(.regular)` and `.glassEffect(.clear)`
 * over grey 128, docs/native-ab): a regular panel's face is 119 in the dark on iOS (198 light);
 * a clear one's 154 on iOS and 155 on the Mac in either theme, its outermost row and the next
 * lifted to white (+101 on iOS, +95 on the Mac's outermost point).
 *
 * Failure cases, written before the code:
 *   1. iOS's platter does not follow the dark: in the dark, over grey 128, `ios.platter` (and the
 *      card, sidebar and notification that iOS draws with it) is more than 3 levels off the
 *      native regular panel's 119;
 *   2. white ink on it in the dark is less legible than on a control's glass: over greys 128, 200
 *      and 255 white's contrast against the card's face is under 0.95 of its contrast against the
 *      `control`'s face over the same grey;
 *   3. the light one moved: in the light, over grey 128, `ios.platter` is not 147 (19 + Y) within
 *      2 levels;
 *   4. there is no clear glass: `ios.clear` or `macos.clear` is not a material, or the role
 *      `control.clear` does not take them on iOS and on the Mac;
 *   5. clear is not the platform's clear: over grey 128 its face is more than 3 levels off 154
 *      (iOS) or 155 (the Mac), in either theme;
 *   6. its rim is not clear glass's: over grey 128, in either theme, the brightest of the two rows
 *      inside its top edge is not at least 60 levels over its face.
 * What each case reads is written as the test's output (regular-clear.json).
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(
    test.info().outputPath('regular-clear.json'),
    JSON.stringify(evidence, null, 2) + '\n',
  )
})

const themes = ['light', 'dark'] as const
const linear = (level: number) => {
  const c = level / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (c: readonly number[]) =>
  0.2126 * linear(c[0]!) + 0.7152 * linear(c[1]!) + 0.0722 * linear(c[2]!)
const contrast = (a: readonly number[], b: readonly number[]) => {
  const [high, low] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (high! + 0.05) / (low! + 0.05)
}
const mean = (c: readonly number[]) => (c[0]! + c[1]! + c[2]!) / 3

/**
 * One glass of `material` (200 × 100, corner 16, at the page's (100, 100)) over a flat grey: its
 * face, and the first two device pixels inside its top edge, read off one screenshot of it at the
 * page's scale.
 */
async function material(page: Page, id: string, theme: string, grey: number) {
  await page.goto(
    `/materials.html?material=${id}&w=200&h=100&r=16&theme=${theme}&backdrop=flat&grey=${grey}`,
  )
  await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
    timeout: 5000,
  })
  await page.waitForTimeout(300)
  const clip = { x: 88, y: 88, width: 224, height: 124 }
  const png = await page.screenshot({ clip, scale: 'device' })
  return page.evaluate(
    async ({ src, clip }) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
      context.drawImage(image, 0, 0)
      const scale = devicePixelRatio,
        at = (x: number, y: number) =>
          [...context.getImageData(Math.floor(x * scale), Math.floor(y * scale), 1, 1).data].slice(
            0,
            3,
          )
      const top = (100 - clip.y) * scale
      return {
        face: at(200 - clip.x, 150 - clip.y),
        rows: [0, 1].map((k) => at(200 - clip.x, (top + k + 0.5) / scale)),
      }
    },
    { src: `data:image/png;base64,${png.toString('base64')}`, clip },
  )
}

/** Each role's tile over a flat grey (the components page's `roles` case). */
async function roleFace(page: Page, role: string) {
  const tile = page.getByTestId(role)
  await expect(tile).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  const box = (await tile.boundingBox())!
  return pixel(page, Math.round(box.x + box.width / 2), Math.round(box.y + box.height / 2))
}

test('1–2. iOS platter in the dark: the native panel, and white on it as legible as on a control', async ({
  page,
}) => {
  const read: Record<string, unknown> = {}
  const platter = await material(page, 'ios.platter', 'dark', 128)
  read['ios.platter dark 128'] = platter.face
  expect(Math.abs(mean(platter.face) - 119)).toBeLessThanOrEqual(3)
  for (const grey of [128, 200, 255]) {
    await open(page, 'roles', { platform: 'ios', theme: 'dark', extra: `grey=${grey}` })
    await page.waitForTimeout(1000)
    const control = await roleFace(page, 'control')
    for (const role of ['card', 'sidebar', 'notification']) {
      const face = await roleFace(page, role)
      const white = [255, 255, 255]
      read[`${role} dark ${grey}`] = {
        face,
        control,
        ratio: contrast(white, face),
        controlRatio: contrast(white, control),
      }
      if (grey === 128) expect(Math.abs(mean(face) - 119), `${role}`).toBeLessThanOrEqual(3)
      expect(contrast(white, face), `${role} over ${grey}`).toBeGreaterThanOrEqual(
        0.95 * contrast(white, control),
      )
    }
  }
  evidence['platter dark'] = read
})

test('3. iOS platter in the light stays 19 + Y', async ({ page }) => {
  const { face } = await material(page, 'ios.platter', 'light', 128)
  evidence['platter light'] = face
  for (const channel of face) expect(Math.abs(channel - 147)).toBeLessThanOrEqual(2)
})

test('4. clear glass is a material and a role', async ({ page }) => {
  await page.goto('/materials.html?material=ios.pill')
  const found = await page.evaluate(() => {
    const { materials, roles } = (
      window as unknown as { meniscus: typeof import('../src/index.js') }
    ).meniscus
    return {
      ios: 'ios.clear' in materials,
      macos: 'macos.clear' in materials,
      role: (roles as Record<string, unknown>)['control.clear'] ?? null,
    }
  })
  evidence['clear exists'] = found
  expect(found).toEqual({
    ios: true,
    macos: true,
    role: { ios: 'ios.clear', macos: 'macos.clear' },
  })
})

// Each at its platform's scale, as the native A/B read it: iOS at 3x, the Mac at 1x.
for (const [id, native, scale] of [
  ['ios.clear', 154, 3],
  ['macos.clear', 155, 1],
] as const)
  test.describe(id, () => {
    test.use({ deviceScaleFactor: scale })
    test(`5–6. ${id}: the platform's clear face and rim over grey 128`, async ({ page }) => {
      for (const theme of themes) {
        const { face, rows } = await material(page, id, theme, 128)
        evidence[`${id} ${theme}`] = { face, rows }
        expect(Math.abs(mean(face) - native), `${theme} face`).toBeLessThanOrEqual(3)
        expect(Math.max(...rows.map(mean)) - mean(face), `${theme} rim`).toBeGreaterThanOrEqual(60)
      }
    })
  })
