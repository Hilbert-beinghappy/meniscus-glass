import { expect, test, type Browser } from '@playwright/test'
import { readFile, writeFile } from 'node:fs/promises'

/*
 * What a large pane costs a frame while content scrolls under it (demo/scroll.ts). Headless
 * Chromium composites in software, as a machine without GPU compositing does: every frame draws the
 * pane's backdrop filter on the CPU, in the compositor's Display::DrawAndSwap. Measured in one run,
 * so that a slow machine slows each alike: the page alone; a Mac sidebar's glass (`macos.pane`,
 * 260 × 624 at 2x, too large for its rim) with its blur and tone alone; that glass unbent, as a
 * machine without GPU compositing is given it; and bent, as it is. Failure cases, written before
 * the filter was trimmed:
 *   1. a pane that draws no rim works one out all the same: unbent, a frame costs more than a
 *      quarter more than its blur and tone alone (at the median);
 *   2. the bend is worked out over the whole pane, where only the band along its edge bends, and
 *      the rim with it (0.2.1): bent, a frame costs more than twice its blur and tone alone (at the
 *      median). 0.2.1 comes to 2.7–3.9 times on arm64 (Mac and Linux), the trimmed filter to
 *      1.0–1.3 there and 1.6 on x86 Linux. Not against unbent: what the band's bend adds differs by
 *      processor, under a quarter of blur and tone on arm64 but 55–65% on x86, near what a bend
 *      over the whole pane adds on arm64 (70–140%), and 0.2.1 bent is only 1.4–1.6 times unbent
 *      there;
 *   3. any of the four draws 60 frames or fewer in its three seconds (the content did not scroll).
 * Every frame's time, by mode, is written as the test's output (frames.json).
 */
const modes = {
  none: 'material=none',
  bare: 'material=macos.pane&bare=1',
  unbent: 'material=macos.pane&gpu=false',
  bent: 'material=macos.pane',
} as const

async function scrolling(browser: Browser, query: string) {
  const page = await browser.newPage({
    deviceScaleFactor: 2,
    viewport: { width: 1200, height: 640 },
    baseURL: test.info().project.use.baseURL,
  })
  await page.goto(`/scroll.html?${query}`)
  if (!query.includes('none'))
    await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true')
  await page.waitForTimeout(600)
  const trace = test.info().outputPath(`trace-${query.replace(/\W+/g, '-')}.json`)
  await browser.startTracing(page, { path: trace, categories: ['viz', 'gpu', 'cc'] })
  await page.locator('#log').evaluate(
    (log) =>
      new Promise<void>((resolve) => {
        const start = performance.now(),
          range = log.scrollHeight - log.clientHeight
        const step = (now: number) => {
          const t = (now - start) / 3000
          log.scrollTop = range * (0.5 - 0.5 * Math.cos(t * Math.PI * 4))
          if (t < 1) requestAnimationFrame(step)
          else resolve()
        }
        requestAnimationFrame(step)
      }),
  )
  await browser.stopTracing()
  await page.close()
  const draws = (
    JSON.parse(await readFile(trace, 'utf8')) as {
      traceEvents: { name: string; ph: string; dur?: number }[]
    }
  ).traceEvents
    .filter((event) => event.name === 'Display::DrawAndSwap' && event.ph === 'X')
    .map((event) => event.dur! / 1000)
    .sort((a, b) => a - b)
  const at = (q: number) => draws[Math.min(draws.length - 1, Math.floor(q * draws.length))]!
  return { frames: draws.length, p50: at(0.5), p95: at(0.95), draws }
}

test('a pane too large for its rim costs a frame about what its blur and tone do, and bent less than twice that', async ({
  browser,
}) => {
  test.setTimeout(120000)
  const frames = {} as Record<keyof typeof modes, Awaited<ReturnType<typeof scrolling>>>
  for (const [mode, query] of Object.entries(modes))
    frames[mode as keyof typeof modes] = await scrolling(browser, query)
  await writeFile(
    test.info().outputPath('frames.json'),
    JSON.stringify({ browser: browser.version(), ...frames }, null, 2) + '\n',
  )
  for (const [mode, { frames: drawn }] of Object.entries(frames))
    expect(drawn, mode).toBeGreaterThan(60)
  expect(frames.unbent.p50, 'unbent').toBeLessThanOrEqual(1.25 * frames.bare.p50)
  expect(frames.bent.p50, 'bent').toBeLessThanOrEqual(2 * frames.bare.p50)
})
