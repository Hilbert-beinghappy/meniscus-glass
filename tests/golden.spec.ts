import { expect, test, type Browser, type Page } from '@playwright/test'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

/*
 * The original options (`{ lens, sized, dockRim }`) look the same after a change to the engine, to
 * the byte: every filter the page holds, written out, and a screenshot of the page, for the golden
 * page (demo/golden.ts: every combination over one picture, in both themes, at 1x and 2x, fully
 * tinted and on a display other than sRGB), the showcase and the flat greys.
 *
 * Recorded only when asked, on the machine that compares: `GOLDEN=before npx playwright test
 * golden` at the commit before the change writes .golden/before; `GOLDEN=after
 * GOLDEN_AGAINST=before …` at the change writes .golden/after and fails on any filter or pixel
 * that differs, with what differs in the test's output (golden.json).
 *
 * Filters are compared by what they hold, not by their numbers: each glass's `url(#id)` reads as
 * the filter it names. A filter's number is the order the page made it in, and a component that
 * stops making a filter no glass draws with (the showcase's resting controls made three alike that
 * none named) renumbers the rest without changing a pixel.
 */
const label = process.env.GOLDEN,
  against = process.env.GOLDEN_AGAINST
test.skip(!label, 'goldens are recorded only when asked (GOLDEN=<label>)')

const p3 =
  '{primaries:{r:[0.6800, 0.3200], g:[0.2650, 0.6900], b:[0.1500, 0.0600], w:[0.3127, 0.3290]}, transfer:BT709_APPLE, matrix:RGB, range:FULL}'
const scenes: { name: string; url: string; scale: number }[] = [
  ...(['light', 'dark'] as const).flatMap((theme) =>
    [1, 2].map((scale) => ({
      name: `golden-${theme}-${scale}x`,
      url: `/golden.html?theme=${theme}`,
      scale,
    })),
  ),
  { name: 'golden-dark-tinted-2x', url: '/golden.html?theme=dark&tint=1', scale: 2 },
  {
    name: 'golden-light-p3-2x',
    url: `/golden.html?theme=light&space=${encodeURIComponent(p3)}`,
    scale: 2,
  },
  { name: 'showcase-light', url: '/?scene=showcase&theme=light', scale: 1 },
  { name: 'showcase-dark', url: '/?scene=showcase&theme=dark', scale: 1 },
  ...(['light', 'dark'] as const).flatMap((theme) =>
    [21, 128, 255].map((grey) => ({
      name: `flat-${theme}-${grey}`,
      url: `/?scene=flat&grey=${grey}&theme=${theme}`,
      scale: 1,
    })),
  ),
]

async function open(browser: Browser, url: string, scale: number) {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 1100, height: 720 },
    deviceScaleFactor: scale,
  })
  const page = await context.newPage()
  await page.goto(url)
  return page
}

// What the glass is: every filter on the page and how each glass names its own.
const filters = (page: Page) =>
  page.evaluate(() =>
    [
      ...[...document.querySelectorAll('filter')].map((filter) => filter.outerHTML),
      ...[...document.querySelectorAll<HTMLElement>('[data-glass]')].map(
        (element) => element.getAttribute('style') ?? '',
      ),
    ].join('\n'),
  )

// The filters written out, by what they hold: the page's own filters (the seal, the tones) by name,
// and every glass's `url(#id)` as the numbered filter it names, without its number.
const content = (dom: string) => {
  const held = new Map(
    [...dom.matchAll(/<filter id="([^"]+)"(.*?)<\/filter>/gs)].map(([, id, body]) => [id!, body!]),
  )
  return [
    ...[...held].filter(([id]) => !/^meniscus-glass-\d+$/.test(id)).map(([id, body]) => id + body),
    ...dom
      .split('\n')
      .filter((line) => !line.startsWith('<') && !line.startsWith(' '))
      .map((line) => line.replace(/url\(#([^)]+)\)/g, (_, id: string) => `url(${held.get(id)})`)),
  ].join('\n')
}

// Pixels that differ between two screenshots, decoded in the page.
const difference = (page: Page, a: Buffer, b: Buffer) =>
  page.evaluate(
    async ([a, b]) => {
      const decode = async (src: string) => {
        const image = new Image()
        image.src = `data:image/png;base64,${src}`
        await image.decode()
        const canvas = new OffscreenCanvas(image.width, image.height),
          context = canvas.getContext('2d')!
        context.drawImage(image, 0, 0)
        return context.getImageData(0, 0, image.width, image.height).data
      }
      const [x, y] = await Promise.all([decode(a!), decode(b!)])
      let pixels = 0,
        most = 0
      for (let k = 0; k < x.length; k += 4) {
        const step = Math.max(...[0, 1, 2, 3].map((c) => Math.abs(x[k + c]! - y[k + c]!)))
        if (step) pixels++
        most = Math.max(most, step)
      }
      return { pixels, most, sameSize: x.length === y.length }
    },
    [a.toString('base64'), b.toString('base64')],
  )

const report: Record<string, unknown> = {}
test.afterAll(async () => {
  if (label)
    await writeFile(test.info().outputPath('golden.json'), JSON.stringify(report, null, 2) + '\n')
})

for (const scene of scenes)
  test(`golden: ${scene.name}`, async ({ browser }) => {
    const page = await open(browser, scene.url, scene.scale)
    // Every glass that refracts at rest has, and the panes have bent in on their spring.
    const panes = page.locator('[data-glass=""], [data-glass="pane"], [data-glass="sized"]')
    await expect(panes.first()).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
    for (const pane of await panes.all())
      await expect(pane).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
    await page.waitForTimeout(1200)
    const dom = await filters(page),
      png = await page.screenshot()
    const directory = `.golden/${label}`
    await mkdir(directory, { recursive: true })
    await writeFile(`${directory}/${scene.name}.html`, dom)
    await writeFile(`${directory}/${scene.name}.png`, png)
    if (!against) return
    const [domBefore, pngBefore] = await Promise.all([
      readFile(`.golden/${against}/${scene.name}.html`, 'utf8'),
      readFile(`.golden/${against}/${scene.name}.png`),
    ])
    const pixels = png.equals(pngBefore)
      ? { pixels: 0, most: 0, sameSize: true }
      : await difference(page, png, pngBefore)
    report[scene.name] = {
      filtersEqual: content(dom) === content(domBefore),
      filtersBytesEqual: dom === domBefore,
      pngBytesEqual: png.equals(pngBefore),
      ...pixels,
    }
    expect(content(dom), 'the filters, by what they hold').toBe(content(domBefore))
    expect(pixels).toEqual({ pixels: 0, most: 0, sameSize: true })
    await page.context().close()
  })
