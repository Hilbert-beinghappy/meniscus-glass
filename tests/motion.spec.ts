import { expect, test, type Locator, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { sampleSpring, springs } from '../src/spring.js'
import { open, slowFrames, type Signature } from './helpers.js'

/*
 * Motion (docs/controls.md §3), as the components page shows it. Failure cases, written before the
 * motion:
 *   1. the scrim's spring is not data in `springs` (`scrim`: duration 2π·0.24, bounce 0), or its
 *      path, a frame at a time, departs from p(t) = 1 − (1 + t/τ)·e^(−t/τ), τ 0.24 s, by more than
 *      0.01 (the integrator's step);
 *   2. a scrim closed when the page is drawn is shown at all, even for a frame; opened, its
 *      opacity does not follow p(t) within 0.06 (a frame's worth), or it jumps, or it does not come
 *      to rest at 1; closed from rest, it takes presses while it fades, it does not fade along
 *      1 − p(t), or once faded it is still shown; with its frames about 45ms apart (a runner that
 *      composites slower than 30 frames a second, as CI's does at times) it falls behind p(t) by
 *      more than the same 0.06;
 *   3. a notification list's header (its title and its close button) is not at opacity 0.22 and
 *      blurred 3px before the list has moved, 0.61 and 1.5px at 12pt of travel, 1 and unblurred at
 *      24pt and beyond; or the header itself is faded or filtered, so the glass button in it sees
 *      nothing behind it;
 *   4. an item entering the stack at the list's bottom edge is not scaled by where its centre is:
 *      1 while 45pt or more above the edge, 0.87 at the edge, linear between (within 0.005); an
 *      item fades as it enters; or an item does not lie beneath the one above it;
 *   5. a glass that moves (a notification scrolled, scaled into the stack) is not the glass it is
 *      at rest: its filter, its blur or what it draws outside changes, or it is filtered;
 *   6. Control Center's light: on iOS, a module's and a round button's rim light is not turned by
 *      the pointer across the window (72° at its left edge, 89° at its right, linear between) or,
 *      where the device reports it, by its tilt (gamma −45° → 72°, 0 → 80.5°, +45° → 89°, clamped
 *      beyond); once the device's tilt is reported, the pointer still turns it; before either, it
 *      is not the material's own light; on macOS, where the rims have no light to turn, the
 *      pointer changes the glass.
 * The numbers read are written as the test's output (motion.json), with screenshots.
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('motion.json'), JSON.stringify(evidence, null, 2) + '\n')
})

const tau = 0.24,
  law = (t: number) => 1 - (1 + t / tau) * Math.exp(-t / tau)
const frames = (page: Page, count = 2) =>
  page.evaluate(
    (count) =>
      new Promise<void>((done) => {
        const next = (left: number) => (left ? requestAnimationFrame(() => next(left - 1)) : done())
        next(count)
      }),
    count,
  )

test('1. the scrim spring is the measured critically damped spring', () => {
  expect(springs.scrim).toEqual({ duration: 2 * Math.PI * tau, bounce: 0 })
  const path = sampleSpring(springs.scrim).map((sample, frame) => ({
    t: frame / 60,
    value: sample.value,
  }))
  const worst = Math.max(...path.map(({ t, value }) => Math.abs(value - law(t))))
  evidence.spring = { frames: path.length, worst }
  expect(worst).toBeLessThanOrEqual(0.01)
})

// The scrim's opacity a frame at a time from the frame after the press of `button`, for `seconds`.
const fade = (scrim: Locator, button: string, seconds: number) =>
  scrim.evaluate(
    (element, [button, seconds]) =>
      new Promise<{ t: number; opacity: number; presses: string }[]>((done) => {
        const samples: { t: number; opacity: number; presses: string }[] = [],
          press = [...document.querySelectorAll('button')].find(
            (node) => node.textContent === button,
          )!
        const start = performance.now()
        press.click()
        const read = () => {
          const t = (performance.now() - start) / 1000,
            style = getComputedStyle(element)
          samples.push({ t, opacity: Number(style.opacity), presses: style.pointerEvents })
          if (t < (seconds as number)) requestAnimationFrame(read)
          else done(samples)
        }
        requestAnimationFrame(read)
      }),
    [button, seconds] as const,
  )

test('2. a scrim fades on that spring (ios)', async ({ page }) => {
  await open(page, 'scrims', { platform: 'ios', extra: 'closed=1' })
  const scrim = page.getByTestId('scrim.controls')
  const drawn = await scrim.evaluate((element) => {
    const style = getComputedStyle(element)
    return { visibility: style.visibility, opacity: style.opacity }
  })
  expect(drawn).toEqual({ visibility: 'hidden', opacity: '0' })

  const opening = await fade(scrim, 'Open scrims', 1.2)
  // The spring is a frame behind the clock at most, and its first frame comes after the press.
  const late = (sample: { t: number; opacity: number }) =>
    Math.min(...[0, 1 / 60, 2 / 60].map((lag) => Math.abs(sample.opacity - law(sample.t - lag))))
  const openingWorst = Math.max(...opening.map(late))
  await expect(scrim).toBeVisible()
  // Closed from rest: when the samples end the spring is still short of 1 (p(1.2 s) is 0.96), and
  // closed from there its path starts that much ahead of 1 − p(t).
  await expect(scrim).toHaveCSS('opacity', '1')

  const closing = await fade(scrim, 'Close scrims', 1.2)
  const closingWorst = Math.max(
    ...closing.map((sample) => late({ t: sample.t, opacity: 1 - sample.opacity })),
  )
  evidence.scrim = {
    opening: opening.map(({ t, opacity }) => [+t.toFixed(3), +opacity.toFixed(3)]),
    closing: closing.map(({ t, opacity }) => [+t.toFixed(3), +opacity.toFixed(3)]),
    openingWorst,
    closingWorst,
  }
  expect(openingWorst).toBeLessThanOrEqual(0.06)
  expect(closingWorst).toBeLessThanOrEqual(0.06)
  expect(new Set(closing.map((sample) => sample.presses))).toEqual(new Set(['none']))
  await expect(scrim).toBeHidden({ timeout: 5000 })
})

test('2. a scrim keeps the clock when its frames come slowly (ios)', async ({ page }) => {
  await open(page, 'scrims', { platform: 'ios', extra: 'closed=1' })
  const scrim = page.getByTestId('scrim.controls')
  await slowFrames(page, 45)
  // Its opacity at each frame's own time (the time the spring is stepped to), from the press.
  const opening = await scrim.evaluate(
    (element) =>
      new Promise<{ t: number; opacity: number }[]>((done) => {
        const samples: { t: number; opacity: number }[] = [],
          press = [...document.querySelectorAll('button')].find(
            (node) => node.textContent === 'Open scrims',
          )!
        const start = performance.now()
        press.click()
        const read = (now: number) => {
          const t = (now - start) / 1000
          samples.push({ t, opacity: Number(getComputedStyle(element).opacity) })
          if (t < 1.2) requestAnimationFrame(read)
          else done(samples)
        }
        requestAnimationFrame(read)
      }),
  )
  const gaps = opening.slice(1).map((sample, k) => sample.t - opening[k]!.t),
    gap = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length
  // As above, a frame behind at most: the spring is woken after the press renders, so a frame may
  // read what the frame before it drew.
  const worst = Math.max(
    ...opening.map((sample, k) =>
      Math.min(
        ...[sample.t, opening[Math.max(0, k - 1)]!.t].map((t) => Math.abs(sample.opacity - law(t))),
      ),
    ),
  )
  evidence.slowScrim = {
    gap,
    worst,
    opening: opening.map(({ t, opacity }) => [+t.toFixed(3), +opacity.toFixed(3)]),
  }
  expect(gap).toBeGreaterThan(0.04)
  expect(worst).toBeLessThanOrEqual(0.06)
})

const list = (page: Page) => page.getByRole('list', { name: 'Notification Center' })
const scrollTo = async (page: Page, top: number) => {
  await list(page).evaluate((element, top) => (element.scrollTop = top), top)
  await frames(page)
}

for (const platform of ['ios', 'macos'] as const)
  test(`3. a notification list's header reveals over 24pt (${platform})`, async ({ page }) => {
    await open(page, 'notifications', { platform })
    const header = page.getByRole('heading', { name: 'Notification Center' }),
      close = page.getByRole('button', { name: 'Clear all' })
    const read = () =>
      Promise.all(
        [header, close].map((element) =>
          element.evaluate((node) => {
            const style = getComputedStyle(node)
            return [+Number(style.opacity).toFixed(3), style.filter]
          }),
        ),
      )
    const seen: Record<number, unknown> = {}
    for (const [travel, opacity, blur] of [
      [0, 0.22, 'blur(3px)'],
      [12, 0.61, 'blur(1.5px)'],
      [24, 1, 'none'],
      [48, 1, 'none'],
    ] as const) {
      await scrollTo(page, travel)
      const shown = await read()
      seen[travel] = shown
      if (travel % 24 === 0 && travel < 48)
        await page.screenshot({ path: test.info().outputPath(`header-${travel}-${platform}.png`) })
      for (const [value, filter] of shown) {
        expect(value, `opacity at ${travel}`).toBeCloseTo(opacity, 2)
        expect(filter, `blur at ${travel}`).toBe(blur)
      }
    }
    evidence[`header/${platform}`] = seen
    // The header holds glass: it is neither faded nor filtered itself.
    const holder = await close.evaluate((node) => {
      const style = getComputedStyle(node.parentElement!)
      return { opacity: style.opacity, filter: style.filter, backdrop: style.backdropFilter }
    })
    expect(holder).toEqual({ opacity: '1', filter: 'none', backdrop: 'none' })
    await expect(close).toHaveAttribute('data-refracting', 'true')
  })

// Each item's scale and how far its centre lies above the list's bottom edge.
const stack = (page: Page) =>
  list(page).evaluate((element) => {
    const edge = element.getBoundingClientRect().bottom
    return [...element.querySelectorAll<HTMLElement>(':scope > [role="listitem"]')].map((item) => {
      const box = item.getBoundingClientRect(),
        style = getComputedStyle(item)
      return {
        above: edge - (box.top + box.bottom) / 2,
        scale: box.height / item.offsetHeight,
        opacity: Number(style.opacity),
        z: style.zIndex,
      }
    })
  })

test('4. items entering the stack scale by where they are (ios)', async ({ page }) => {
  await open(page, 'notifications', { platform: 'ios' })
  const rows: { above: number; scale: number; meant: number }[] = []
  for (let top = 0; top <= 84; top += 7) {
    await scrollTo(page, top)
    const items = await stack(page)
    const z = items.map((item) => Number(item.z))
    expect(
      z.every((value, index) => index === 0 || value < z[index - 1]!),
      `z ${z}`,
    ).toBe(true)
    for (const item of items) {
      expect(item.opacity).toBe(1)
      const meant = 0.87 + 0.13 * Math.min(1, Math.max(0, item.above / 45))
      rows.push({ above: +item.above.toFixed(2), scale: +item.scale.toFixed(4), meant })
      expect(Math.abs(item.scale - meant), `scale ${item.above.toFixed(1)}pt above`).toBeLessThan(
        0.005,
      )
    }
  }
  evidence.stack = rows.filter((row) => row.above > -60 && row.above < 60)
  // The ramp itself was read, not only its ends.
  expect(rows.filter((row) => row.above > 2 && row.above < 43).length).toBeGreaterThan(3)
})

for (const platform of ['ios', 'macos'] as const)
  test(`5. moving glass is the glass at rest (${platform})`, async ({ page }) => {
    await open(page, 'notifications', { platform })
    const glass = page.locator('[data-role="notification"]')
    const read = () =>
      glass.evaluateAll((elements) =>
        elements.map((element) => ({
          ...(
            window as unknown as {
              inspect: { signature(element: HTMLElement): Signature }
            }
          ).inspect.signature(element as HTMLElement),
          filter2: getComputedStyle(element).filter,
        })),
      )
    await expect(glass.first()).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
    await page.waitForTimeout(900)
    const rest = await read()
    let moved = 0
    for (let step = 0; step < 20; step++) {
      await list(page).evaluate((element) => element.scrollBy(0, 4))
      await frames(page, 1)
      expect(await read()).toEqual(rest)
      moved += 4
    }
    evidence[`moving/${platform}`] = { moved, glass: rest.length }
  })

// A probe's filter for the module's material with its light turned to `degrees`.
const lightAt = (glass: Locator, material: string, degrees?: number) =>
  glass.evaluate(
    async (element, [material, degrees]) => {
      const { inspect } = window as unknown as {
        inspect: {
          probe(
            like: HTMLElement,
            material: string,
            images?: boolean,
            light?: number,
          ): Promise<Signature>
        }
      }
      return (await inspect.probe(element as HTMLElement, material!, true, degrees)).filter
    },
    [material, degrees] as const,
  )
const filterOf = (glass: Locator) =>
  glass.evaluate(
    (element) =>
      (
        window as unknown as { inspect: { signature(element: HTMLElement): Signature } }
      ).inspect.signature(element as HTMLElement).filter,
  )
const tilt = (page: Page, gamma: number) =>
  page.evaluate(
    (gamma) =>
      dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: 60, gamma })),
    gamma,
  )

test("6. Control Center's light turns with the pointer and the tilt (ios)", async ({ page }) => {
  await open(page, 'controlcenter', { platform: 'ios' })
  const width = page.viewportSize()!.width
  const parts = [
    [page.getByTestId('module'), 'ios.cc.module'],
    [page.getByRole('button', { name: 'Wi-Fi' }), 'ios.cc.button'],
  ] as const
  for (const [glass] of parts)
    await expect(glass).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  await page.waitForTimeout(900)
  const seen: Record<string, number> = {}
  const expectLight = async (label: string, degrees: number | undefined) => {
    await frames(page)
    for (const [glass, material] of parts)
      expect(await filterOf(glass), `${material} ${label}`).toBe(
        await lightAt(glass, material, degrees),
      )
    if (degrees !== undefined) seen[label] = degrees
  }
  await expectLight('before any', undefined)
  for (const x of [0, width / 2, width - 1]) {
    await page.mouse.move(x, 600)
    await expectLight(`pointer ${x}`, 72 + (17 * x) / width)
  }
  for (const [gamma, degrees] of [
    [-45, 72],
    [0, 80.5],
    [45, 89],
    [90, 89],
    [-20, 80.5 - (8.5 * 20) / 45],
  ] as const) {
    await tilt(page, gamma)
    await expectLight(`gamma ${gamma}`, degrees)
  }
  await page.mouse.move(0, 600)
  await expectLight('pointer after the tilt', 80.5 - (8.5 * 20) / 45)
  evidence.tilt = seen
})

test('6. Control Center on macOS has no light to turn', async ({ page }) => {
  await open(page, 'controlcenter', { platform: 'macos' })
  const module = page.getByTestId('module')
  await expect(module).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  await page.waitForTimeout(900)
  const rest = await filterOf(module)
  for (const x of [0, 1099]) {
    await page.mouse.move(x, 600)
    await frames(page)
    expect(await filterOf(module)).toBe(rest)
  }
})
