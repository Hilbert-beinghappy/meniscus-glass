import { expect, test, type Locator, type Page } from '@playwright/test'
import { open, pixel } from './helpers.js'

/*
 * A held thumb's shadow on its own face (css/controls.css `.meniscus-glass-shade-face`), over grey
 * 128 on the components page's `chosen` case. Failure cases, written before the code:
 *   1. the lens's face shows the shadow in its lower half alone: 10pt below its top the face is
 *      not darker than 10pt above its bottom (the platform's is, by 13 levels light and 34 dark
 *      over the A/B's picture; here over what the lens shows, at least 5 and 15);
 *   2. the shadow shows above the lens: the page 2pt above its top is not the page's grey;
 *   3. at rest the thumb's face carries a shadow: it is not white;
 *   4. a thumb that stays white while held (transparency off; a slider's with increased contrast)
 *      carries the shadow: 10pt below its top it is not white;
 *   5. with increased contrast a held switch, a lens still, loses the shadow toward its top.
 */
const box = async (locator: Locator) => (await locator.boundingBox())!
const level = (rgb: number[]) => 0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!
const held = async (page: Page, thumb: Locator, at: { x: number; y: number }) => {
  await page.mouse.move(at.x, at.y)
  await page.mouse.down()
  await expect(thumb).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  await page.waitForTimeout(900)
  return box(thumb)
}

for (const theme of ['light', 'dark'] as const)
  for (const platform of ['ios', 'macos'] as const)
    for (const control of ['switch', 'slider'] as const)
      test(`a held ${control}'s shadow lies on its face toward its top (${platform}, ${theme})`, async ({
        page,
      }) => {
        await open(page, 'chosen', { platform, theme, extra: 'grey=128' })
        await page.waitForTimeout(600)
        const thumb =
          control === 'switch'
            ? page
                .getByRole('switch', { name: 'Switch', exact: true })
                .locator('.meniscus-glass-toggle-thumb')
            : page.getByRole('slider', { name: 'Level' }).locator('.meniscus-glass-slider-thumb')
        const rest = await box(thumb)
        expect(
          await pixel(page, rest.x + rest.width / 2, rest.y + rest.height / 2),
          'at rest',
        ).toEqual([255, 255, 255])
        // Held by its end, the face read toward its other end, clear of the glow under the pointer.
        const lens = await held(page, thumb, { x: rest.x + 6, y: rest.y + rest.height / 2 }),
          x = lens.x + lens.width - lens.height / 2,
          upper = level(await pixel(page, x, lens.y + 10)),
          lower = level(await pixel(page, x, lens.y + lens.height - 10)),
          above = await pixel(page, x, lens.y - 2)
        await page.mouse.up()
        expect(lower - upper, `lower ${lower} less upper ${upper}`).toBeGreaterThanOrEqual(
          theme === 'dark' ? 15 : 5,
        )
        expect(above, 'above the lens').toEqual([128, 128, 128])
      })

for (const theme of ['light', 'dark'] as const)
  for (const [control, mode] of [
    ['switch', 'opaque'],
    ['slider', 'opaque'],
    ['slider', 'contrast'],
  ] as const)
    test(`a held ${control} that stays white carries no shadow (${mode}, ${theme})`, async ({
      page,
    }) => {
      await open(page, 'chosen', { platform: 'ios', theme, extra: 'grey=128' })
      await page.evaluate((mode) => (document.documentElement.dataset[mode] = 'true'), mode)
      await page.waitForTimeout(600)
      const thumb =
        control === 'switch'
          ? page
              .getByRole('switch', { name: 'Switch', exact: true })
              .locator('.meniscus-glass-toggle-thumb')
          : page.getByRole('slider', { name: 'Level' }).locator('.meniscus-glass-slider-thumb')
      const rest = await box(thumb)
      await page.mouse.move(rest.x + 6, rest.y + rest.height / 2)
      await page.mouse.down()
      await page.waitForTimeout(900)
      const lens = await box(thumb),
        face = await pixel(page, lens.x + lens.width - lens.height / 2, lens.y + 10)
      await page.mouse.up()
      expect(face).toEqual([255, 255, 255])
    })

test('with increased contrast a held switch keeps the shadow toward its top', async ({ page }) => {
  await open(page, 'chosen', { platform: 'ios', theme: 'dark', extra: 'grey=128' })
  await page.evaluate(() => (document.documentElement.dataset.contrast = 'true'))
  await page.waitForTimeout(600)
  const thumb = page
      .getByRole('switch', { name: 'Switch', exact: true })
      .locator('.meniscus-glass-toggle-thumb'),
    rest = await box(thumb),
    lens = await held(page, thumb, { x: rest.x + 6, y: rest.y + rest.height / 2 }),
    x = lens.x + lens.width - lens.height / 2,
    upper = level(await pixel(page, x, lens.y + 10)),
    lower = level(await pixel(page, x, lens.y + lens.height - 10))
  await page.mouse.up()
  expect(lower - upper, `lower ${lower} less upper ${upper}`).toBeGreaterThanOrEqual(15)
})
