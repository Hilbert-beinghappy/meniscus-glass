import { expect, test } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { pixel } from './helpers.js'

/*
 * The colour's gain g of each glass whose tone is not neutral, T(Y) + g·(C − Y), as measured on
 * Apple's glass: the live Mac captures over the muted colour checker (docs/design.md §4), fitted
 * with the engine's own forward model (the wallpaper blurred by the material's σ, the body only,
 * past the bend, the tone, clipped to 0–255) for T and g together, the residual 1.4–3.9 levels;
 * and for iOS's Control Center the reconstructed backdrop under the dark screenshot's toggles and
 * modules (g 1.61). Failure cases, written before the change:
 *   1. over a muted colour (the checker's own, in gamut) the face's distance from its grey, set
 *      against the backdrop's, is not the measured g within 0.1 (the spread between the fits; a
 *      tenth over a chroma of 40 is 4 levels): as it was with 1.86 dark on menus and Spotlight
 *      (measured 0.88), 2.05 dark and 1.83 light on the banner (0.93, 0.77), 1.8 on Control
 *      Center (1.1) and 1.7 on the re-measured Dock (1.12 dark, 1.21 light), each a ratio of
 *      spreads read back through the grey response, g / T′(Y), not g;
 *   2. a glass measured right before moves: the menu's light 0.6 (measured 0.68 over the checker,
 *      0.51 over saturated bars), the Dock's 1.08 and 1.2 (1.11 and 1.21 on the ⌘-Tab switcher,
 *      the same glass), iOS Control Center's 1.6.
 * The gain read from each face is written as the test's output (gain.json).
 */
type Case = { id: string; theme: 'light' | 'dark'; g: number; w: number; h: number; r: number }
const cases: Case[] = [
  { id: 'macos.menu', theme: 'dark', g: 0.88, w: 184, h: 248, r: 14 },
  { id: 'macos.spotlight', theme: 'dark', g: 0.88, w: 400, h: 120, r: 26 },
  { id: 'macos.menu', theme: 'light', g: 0.68, w: 184, h: 248, r: 14 },
  { id: 'macos.spotlight', theme: 'light', g: 0.68, w: 400, h: 120, r: 26 },
  { id: 'macos.banner', theme: 'dark', g: 0.93, w: 350, h: 95, r: 22 },
  { id: 'macos.banner', theme: 'light', g: 0.77, w: 350, h: 95, r: 22 },
  { id: 'macos.cc', theme: 'dark', g: 1.1, w: 140, h: 64, r: 32 },
  { id: 'macos.cc', theme: 'light', g: 1.1, w: 140, h: 64, r: 32 },
  { id: 'macos.cc.small', theme: 'dark', g: 1.1, w: 94, h: 24, r: 12 },
  { id: 'macos.cc.small', theme: 'light', g: 1.1, w: 94, h: 24, r: 12 },
  { id: 'macos.dock.27', theme: 'dark', g: 1.12, w: 400, h: 80, r: 24 },
  { id: 'macos.dock.27', theme: 'light', g: 1.21, w: 400, h: 80, r: 24 },
  { id: 'macos.dock', theme: 'dark', g: 1.11, w: 400, h: 80, r: 24 },
  { id: 'macos.dock', theme: 'light', g: 1.21, w: 400, h: 80, r: 24 },
  { id: 'ios.cc.button', theme: 'dark', g: 1.61, w: 70, h: 70, r: 35 },
  { id: 'ios.cc.module', theme: 'dark', g: 1.61, w: 155, h: 155, r: 32 },
]
// Two of the checker's squares, warm and cool.
const colours = [
  [160, 112, 80],
  [80, 128, 160],
] as const

const read: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('gain.json'), JSON.stringify(read, null, 2) + '\n')
})

for (const { id, theme, g, w, h, r } of cases)
  test(`${id} (${theme}): the colour's gain is the measured ${g}`, async ({ page }) => {
    let across = 0,
      along = 0
    const faces: number[][] = []
    for (const colour of colours) {
      await page.goto(
        `/materials.html?material=${id}&theme=${theme}&w=${w}&h=${h}&r=${r}&backdrop=colour&rgb=${colour.join(',')}`,
      )
      await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
        timeout: 5000,
      })
      await page.waitForTimeout(150)
      const face = await pixel(page, 100 + w / 2, 100 + h / 2)
      faces.push(face)
      // Each channel's distance from the mean of the three, the face's against the backdrop's: the
      // grey T(Y) is the same on all three and drops out.
      const mean = (c: readonly number[]) => (c[0]! + c[1]! + c[2]!) / 3
      colour.forEach((c, k) => {
        const from = c - mean(colour)
        across += from * from
        along += from * (face[k]! - mean(face))
      })
    }
    const shown = along / across
    read[`${id} ${theme}`] = { measured: g, shown: +shown.toFixed(3), faces }
    expect(Math.abs(shown - g), `${id} (${theme}) shows g ${shown.toFixed(2)}`).toBeLessThan(0.1)
  })
