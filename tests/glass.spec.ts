import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

/*
 * The package's glass, in Chromium, on its demo (demo/). Failure cases, written before the demo:
 *   1. importing the package touches the page: before anything is made glass there is a filter on
 *      it; or attachGlass does not lay the seal, the Dock's two tones and the glass's own filter
 *      (four in all); or dispose leaves the glass's own behind or its `--refract` set;
 *   2. a pane does not become glass: within its first seconds a pane has no `--refract` naming a
 *      filter that holds a displacement map, or is not marked `data-refracting`;
 *   3. the face is not the Dock's tone of what lies behind it: over flat greys of 21, 128 and 255
 *      a pane's middle differs from 48.4 + 0.695·B (light) or 11 + 0.919·B − 0.000992·B² (dark)
 *      by more than 2.5 levels;
 *   4. anything is drawn outside the glass: 4px outside its edge the page differs from the flat
 *      grey by more than 1 level;
 *   5. the rim is not lit: over mid grey the top rim's outermost device pixel is not brighter than
 *      the face by at least 20 levels (the Dock's adds about 39 there, dark; 65 light);
 *   6. a held switch is not the Mac's: the showcase's (the Mac's) switch thumb is glass
 *      (`data-refracting`) at rest, while pressed (AppKit's stays as it is, measured:
 *      scripts/native-ab) or once let go;
 *   7. transparency off leaves glass: with `data-opaque="true"` a pane keeps `--refract` or a
 *      backdrop filter;
 *   8. the host's tokens lose to the package's defaults: a host's own `--accent` does not fill
 *      a switch that is on;
 *   9. a drop does not enter as a drop: the bubble's surface is not clipped to a contour while it
 *      enters, or is still marked `data-liquid` once it has landed.
 * The showcase in both themes and every measurement are written as the test's output.
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('glass.json'), JSON.stringify(evidence, null, 2) + '\n')
})

const dockTone = (theme: 'light' | 'dark', b: number) =>
  theme === 'light' ? 48.4 + 0.695 * b : 11 + 0.919 * b - 0.000992 * b * b

async function pixel(page: Page, x: number, y: number) {
  const png = await page.screenshot({ clip: { x, y, width: 1, height: 1 }, scale: 'device' })
  const data = await page.evaluate(
    async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const canvas = new OffscreenCanvas(1, 1),
        context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      return [...context.getImageData(0, 0, 1, 1).data]
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )
  return data.slice(0, 3)
}

test('importing does nothing; attaching lays the filters; disposing takes them back', async ({
  page,
}) => {
  await page.goto('/bare.html')
  await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
  const counts = await page.evaluate(() => (window as unknown as { counts: unknown }).counts)
  evidence.bare = counts
  expect(counts).toEqual({ imported: 0, attached: 4, disposed: 3, refractAfterDispose: '' })
})

for (const theme of ['light', 'dark'] as const)
  test(`a pane over flat grey is the Dock's glass (${theme})`, async ({ page }) => {
    const measured: Record<string, unknown> = {}
    for (const grey of [21, 128, 255]) {
      await page.goto(`/?scene=flat&grey=${grey}&theme=${theme}`)
      const pane = page.locator('[data-glass="pane"]')
      await expect(pane).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
      const filter = await pane.evaluate((element) => {
        const id = element.style.getPropertyValue('--refract').match(/#([^)]+)\)/)?.[1]
        return id ? !!document.getElementById(id)?.querySelector('feDisplacementMap') : false
      })
      expect(filter, 'a displacement map').toBe(true)
      // Let the bend rise in on its spring.
      await page.waitForTimeout(800)
      const box = (await pane.boundingBox())!
      const face = await pixel(page, box.x + box.width / 2, box.y + box.height / 2)
      const outside = await pixel(page, box.x + box.width / 2, box.y - 4)
      const rim = await pixel(page, box.x + box.width / 2, box.y)
      const expected = dockTone(theme, grey)
      measured[grey] = { face, outside, rim, expected }
      for (const channel of face) expect(Math.abs(channel - expected)).toBeLessThanOrEqual(2.5)
      for (const channel of outside) expect(Math.abs(channel - grey)).toBeLessThanOrEqual(1)
      if (grey === 128) expect(rim[1]! - face[1]!).toBeGreaterThanOrEqual(20)
    }
    evidence[`flat-${theme}`] = measured
  })

test('the showcase: held controls, transparency, host tokens, a drop', async ({ page }) => {
  await page.goto('/?scene=showcase&theme=light')
  const panes = page.locator('[data-glass="pane"], [data-glass="sized"]')
  await expect(panes.first()).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  for (const pane of await panes.all())
    await expect(pane).toHaveAttribute('data-refracting', 'true')
  await page.waitForTimeout(800)
  await page.screenshot({ path: test.info().outputPath('showcase-light.png') })

  // The Mac's switch (iOS's look, chosen for the Mac: docs/controls.md), held, turns to iOS's
  // lens, and is no glass again once let go.
  const toggle = page.getByRole('switch', { name: 'Glass switch' }),
    thumb = toggle.locator('[data-glass="toggle"]')
  await expect(thumb).not.toHaveAttribute('data-refracting')
  const box = (await toggle.boundingBox())!
  await page.mouse.move(box.x + 10, box.y + box.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(600)
  await expect(thumb).toHaveAttribute('data-refracting', 'true')
  await page.mouse.up()
  await page.waitForTimeout(600)
  await expect(thumb).not.toHaveAttribute('data-refracting')

  // The press was a click: the switch is on, iOS's green (#34c759), not the host's accent.
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await page.waitForTimeout(600)
  const fill = await toggle.evaluate((element) => getComputedStyle(element).backgroundColor)
  evidence.toggleFill = fill
  // color-mix() gives `color(srgb r g b)` in 0–1.
  const levels = fill
    .match(/[\d.]+/g)!
    .slice(0, 3)
    .map((value) => Math.round(Number(value) * (fill.startsWith('color(') ? 255 : 1)))
  expect(levels).toEqual([52, 199, 89])

  // A drop enters clipped to its contour and lands as a pane.
  await page.getByRole('button', { name: 'Drop a bubble' }).click()
  const surface = page.locator('[data-drop-surface]').last()
  const entering = await surface.evaluate((element) => ({
    liquid: element.dataset.liquid !== undefined,
    clipped: element
      .getAnimations()
      .some((animation) =>
        (animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'clipPath' in frame),
      ),
  }))
  evidence.drop = entering
  expect(entering).toEqual({ liquid: true, clipped: true })
  await expect(surface).not.toHaveAttribute('data-liquid', { timeout: 3000 })

  // Dark, then transparency off.
  await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'))
  await page.waitForTimeout(1000)
  await page.screenshot({ path: test.info().outputPath('showcase-dark.png') })
  await page.evaluate(() => (document.documentElement.dataset.opaque = 'true'))
  for (const pane of await panes.all()) {
    await expect(pane).not.toHaveAttribute('data-refracting')
    const filter = await pane.evaluate((element) => ({
      refract: element.style.getPropertyValue('--refract'),
      backdrop: getComputedStyle(element).backdropFilter,
    }))
    expect(filter).toEqual({ refract: '', backdrop: 'none' })
  }
})
