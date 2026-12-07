import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { traced } from './helpers.js'

/*
 * A slider's thumb bulging out of its track (attachGlassTrack; demo/track.html: one 300pt slider at
 * 100, 100, its 6pt track centred 118pt down, 2x). While the thumb is held, the track is glass of
 * the thumb's own material and joins it, as a glass group joins its members (spacing 12); the thumb
 * keeps its own glass (iOS: minified 0.81 and its colours parted), and the track's glass stops at
 * its outline. With `material=macos.dock&bare=1` over a grey of 21, the fill and the thumb are not
 * drawn and the track's glass alone reads as the Dock's tone (63) over the bare grey. Failure cases,
 * written before the engine:
 *   1. it is not one body: held in the middle, near either end and pulled past either end, the
 *      track's glass (a level above 42) and the thumb's capsule are not one connected part, or the
 *      track's glass is a handful of pixels;
 *   2. it cracks, or does not bulge: held in the middle, a device pixel of the track's centre row
 *      outside the thumb's box is the bare grey (within 1); 1pt above and below the track, half a
 *      point outside either side of the thumb is not glass (the neck), or 12pt (the spacing) outside
 *      it is not the bare grey within 1; or the thumb's middle is glass (the track runs on under the
 *      thumb's own glass);
 *   3. it jumps or strays: dragged from 30pt before the left end to 30pt past the right end (1pt
 *      steps within 50pt of either end, 3pt between), in some frame a device pixel lies on the wrong
 *      side of the outline the design gives by more than half a point (the track's capsule and a
 *      capsule as tall as the held thumb, 33pt, between the thumb's sides, joined by the normalised
 *      quadratic smooth minimum with k = spacing / 4, less that capsule: glass within, the bare grey
 *      within 4 levels outside), or a frame shows no glass; every frame on the design's outline,
 *      none jumps;
 *   4. dragging makes work each frame: over 30 frames held in the middle and moved 3pt each, and
 *      over 30 frames moved 2pt each across the left end, on iOS and on macOS with their own
 *      materials, the page lays out or works out its styles from within a script (a Chromium
 *      trace), or paints a map (a canvas made into an image); in the middle any map is swapped
 *      (an href written), and across the end more than one per frame for each of its maps;
 *   5. letting go does not return it to rest: once a drag is let go and its springs have settled,
 *      the track's glass has a backdrop filter, or the slider differs by more than 1 level from the
 *      same slider opened at the value it was let go at (iOS and macOS, over a picture);
 *   6. the track is not the thumb's glass, or shows within it: held, the track's filter is not the
 *      thumb's material (its filter written out, less its maps and its cut, differs from the
 *      thumb's); or within the thumb's face, 5–12pt above and below the track's centre and up to
 *      4pt either side of the thumb's middle, the page differs by more than 1 level from the same
 *      page with the track's glass hidden (iOS and macOS, over a ramp);
 *   7. it degrades wrong: with `data-opaque` the track's glass keeps a backdrop filter; without GPU
 *      compositing it displaces; with reduced motion it is still glass 100ms after it is let go;
 *   8. unmounting leaves its glass or its filter behind;
 *   9. its glass takes the pointer: the neck hits the track's glass rather than the slider.
 * Every number read is written as the test's output (track.json).
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('track.json'), JSON.stringify(evidence, null, 2) + '\n')
})
test.use({ deviceScaleFactor: 2 })

const x0 = 100,
  y0 = 100,
  W = 300,
  centre = y0 + 18,
  spacing = 12,
  bare = { material: 'macos.dock', bare: 1, backdrop: 'flat', grey: 21 },
  glassAbove = 42
const platforms = ['ios', 'macos'] as const

async function open(page: Page, query: Record<string, string | number>) {
  const search = new URLSearchParams(
    Object.entries({ x: x0, y: y0, w: W, ...query }).map(([key, value]) => [key, String(value)]),
  )
  await page.goto(`/track.html?${search}`)
  await expect(page.getByRole('slider', { name: 'Level' })).toBeAttached()
  await page.waitForTimeout(150)
}
const track = (page: Page) => page.locator('.meniscus-glass-slider-track')
const plate = '[data-glass-track]'
// The thumb's box as laid out (drawn or not).
const sides = (page: Page) =>
  page.evaluate(() => {
    const box = document.querySelector('.meniscus-glass-slider-thumb')!.getBoundingClientRect()
    return { left: box.left, right: box.right, top: box.top, bottom: box.bottom }
  })
const frame = (page: Page) =>
  page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve(0))))
// Presses the thumb where it is and waits until the track is glass.
async function grab(page: Page) {
  const at = await sides(page)
  await page.mouse.move((at.left + at.right) / 2, centre)
  await page.mouse.down()
  await expect(track(page)).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
}

const area = { x: x0 - 40, y: y0 - 10, width: W + 80, height: 56 }
// The green level at each device pixel of `clip`, read in the page; `at` takes CSS px.
async function pixels(page: Page, clip = area) {
  const png = await page.screenshot({ clip, scale: 'device' })
  const { scale, data, width } = await page.evaluate(
    async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const canvas = new OffscreenCanvas(image.width, image.height),
        context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      const all = context.getImageData(0, 0, image.width, image.height).data
      return {
        scale: devicePixelRatio,
        width: image.width,
        data: [...all.filter((_, k) => k % 4 === 1)],
      }
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )
  const at = (x: number, y: number) =>
    data[Math.floor((y - clip.y) * scale) * width + Math.floor((x - clip.x) * scale)]!
  return { at, data, width, height: data.length / width, scale, png }
}

// The glass (a level above `glassAbove`) in a reading: its connected parts, those of it joined with
// the thumb's box, and its outline (glass pixels beside bare ones), in device pixels.
function shape(
  { data, width, height, scale }: Awaited<ReturnType<typeof pixels>>,
  box?: { left: number; right: number; top: number; bottom: number },
) {
  const glass = data.map((level) => level > glassAbove)
  // Within the thumb's capsule (its corner half its height).
  const inBox = (i: number, j: number) => {
    if (!box) return false
    const r = (box.bottom - box.top) / 2,
      qx =
        Math.abs((i + 0.5) / scale + area.x - (box.left + box.right) / 2) -
        (box.right - box.left) / 2 +
        r,
      qy = Math.abs((j + 0.5) / scale + area.y - (box.top + box.bottom) / 2)
    return (qx > 0 ? Math.hypot(qx, qy) : qy) <= r
  }
  const parts = (filled: (i: number, j: number) => boolean) => {
    const seen = new Uint8Array(width * height)
    let count = 0
    for (let start = 0; start < seen.length; start++) {
      if (seen[start] || !filled(start % width, Math.floor(start / width))) continue
      count++
      const stack = [start]
      seen[start] = 1
      while (stack.length) {
        const k = stack.pop()!,
          i = k % width,
          j = (k - i) / width
        for (const [di, dj] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const) {
          const ni = i + di,
            nj = j + dj,
            next = nj * width + ni
          if (ni < 0 || nj < 0 || ni >= width || nj >= height || seen[next]) continue
          if (!filled(ni, nj)) continue
          seen[next] = 1
          stack.push(next)
        }
      }
    }
    return count
  }
  return {
    count: glass.filter(Boolean).length,
    parts: parts((i, j) => glass[j * width + i]!),
    joined: parts((i, j) => glass[j * width + i]! || inBox(i, j)),
  }
}

// The design's glass for a thumb between `left` and `right` (pt, on the page): the signed
// distance to the joined outline (its field over its gradient) and to the thumb's capsule.
function design(left: number, right: number) {
  const k = spacing / 4,
    held = 33 / 2
  const capsule = (px: number, py: number, from: number, to: number, half: number) => {
    const r = Math.min(half, (to - from) / 2),
      qx = Math.abs(px - (from + to) / 2) - (to - from) / 2 + r,
      qy = Math.abs(py - centre) - half + r
    return (qx > 0 && qy > 0 ? Math.hypot(qx, qy) : Math.max(qx, qy)) - r
  }
  const thumb = (px: number, py: number) => capsule(px, py, left, right, held)
  const field = (px: number, py: number) => {
    const a = capsule(px, py, x0, x0 + W, 3),
      b = thumb(px, py),
      h = Math.max(4 * k - Math.abs(a - b), 0) / (4 * k)
    return Math.min(a, b) - h * h * k
  }
  return (px: number, py: number) => {
    const e = 1e-3,
      gx = (field(px + e, py) - field(px - e, py)) / (2 * e),
      gy = (field(px, py + e) - field(px, py - e)) / (2 * e)
    return { joined: field(px, py) / Math.hypot(gx, gy), thumb: thumb(px, py) }
  }
}

test('1. held anywhere, the track and the thumb are one body', async ({ page }) => {
  const read: Record<string, unknown> = {}
  // Where the pointer goes once the thumb is held: the middle, near each end, past each end.
  for (const [name, to] of [
    ['middle', x0 + W / 2],
    ['near left', x0 + 20],
    ['near right', x0 + W - 20],
    ['past left', x0 - 40],
    ['past right', x0 + W + 40],
  ] as const) {
    await open(page, bare)
    await grab(page)
    await page.mouse.move(to, centre, { steps: 8 })
    await page.waitForTimeout(700)
    const box = await sides(page),
      found = shape(await pixels(page), box)
    read[name] = { box, count: found.count, parts: found.parts, joined: found.joined }
    await page.mouse.up()
    expect(found.count, `${name}: glass`).toBeGreaterThan(1000)
    expect(found.joined, `${name}: one body`).toBe(1)
  }
  evidence.body = read
})

test('2. no crack along the track, a neck at the thumb, and nothing under the thumb', async ({
  page,
}) => {
  await open(page, bare)
  await grab(page)
  await page.waitForTimeout(700)
  const box = await sides(page),
    { at } = await pixels(page),
    grey = bare.grey
  const cracks: number[] = []
  for (let x = x0 + 0.25; x < x0 + W; x += 0.5)
    if ((x < box.left || x > box.right) && Math.abs(at(x, centre) - grey) <= 1) cracks.push(x)
  const middle = (box.left + box.right) / 2
  const read = {
    box,
    cracks,
    neck: [-4, 4].flatMap((dy) => [
      at(box.left - 0.5, centre + dy),
      at(box.right + 0.5, centre + dy),
    ]),
    away: [-4, 4].flatMap((dy) => [
      at(box.left - spacing, centre + dy),
      at(box.right + spacing, centre + dy),
    ]),
    under: at(middle, centre),
  }
  evidence.crack = read
  expect(cracks, 'cracks').toEqual([])
  for (const level of read.neck) expect(level, 'the neck').toBeGreaterThan(glassAbove)
  for (const level of read.away) expect(Math.abs(level - grey), 'away').toBeLessThanOrEqual(1)
  expect(Math.abs(read.under - grey), 'under the thumb').toBeLessThanOrEqual(1)
})

test('3. dragged end to end, every frame is on its outline', async ({ page }) => {
  test.setTimeout(120_000)
  await open(page, { ...bare, value: 0 })
  await grab(page)
  await page.waitForTimeout(700)
  const stops: number[] = []
  for (let p = -30; p < 50; p += 1) stops.push(p)
  for (let p = 50; p < W - 50; p += 3) stops.push(p)
  for (let p = W - 50; p <= W + 30; p += 1) stops.push(p)
  // Brought to the first stop and let settle: a long move stretches the thumb.
  await page.mouse.move(x0 + stops[0]!, centre, { steps: 10 })
  await page.waitForTimeout(700)
  const strays: number[][] = [],
    empty: number[] = []
  for (const p of stops) {
    await page.mouse.move(x0 + p, centre)
    await frame(page)
    await frame(page)
    const box = await sides(page),
      read = await pixels(page),
      meant = design(box.left, box.right)
    if (shape(read).count < 500) empty.push(p)
    let wrong = 0
    read.data.forEach((level, k) => {
      const x = area.x + ((k % read.width) + 0.5) / read.scale,
        y = area.y + (Math.floor(k / read.width) + 0.5) / read.scale,
        { joined, thumb } = meant(x, y),
        glass = Math.abs(level - bare.grey) > 4
      if (glass ? joined > 0.5 || thumb < -0.5 : joined < -0.5 && thumb > 0.5) wrong++
    })
    if (wrong) strays.push([p, wrong])
  }
  await page.mouse.up()
  evidence.drag = { frames: stops.length, empty, strays }
  expect(empty, 'frames without glass').toEqual([])
  expect(strays, 'pixels off the outline').toEqual([])
})

for (const platform of platforms)
  test(`4. ${platform}: dragging lays nothing out and paints no map`, async ({ page, browser }) => {
    const read: Record<string, unknown> = {}
    for (const [name, from, step] of [
      ['middle', x0 + 90, 3],
      ['across the left end', x0 + 40, -2],
    ] as const) {
      await open(page, { platform, backdrop: 'flat', grey: 128 })
      await grab(page)
      await page.mouse.move(from, centre, { steps: 6 })
      await page.waitForTimeout(600)
      await page.evaluate(() => {
        const counts = { href: 0, placed: 0, painted: 0 }
        new MutationObserver((records) => {
          for (const record of records)
            if (record.attributeName === 'href') counts.href++
            else counts.placed++
        }).observe(document.body, {
          subtree: true,
          attributes: true,
          attributeFilter: ['href', 'x', 'y', 'width', 'height'],
        })
        const own = HTMLCanvasElement.prototype.toDataURL
        HTMLCanvasElement.prototype.toDataURL = function (...rest) {
          counts.painted++
          return own.apply(this, rest)
        }
        Object.assign(window, { counts })
      })
      const { result, layout, style } = await traced(browser, page, async () => {
        const steps: number[] = []
        let last = performance.now()
        for (let k = 1; k <= 30; k++) {
          await page.mouse.move(from + step * k, centre)
          await frame(page)
          steps.push(await page.evaluate(() => performance.now()))
        }
        steps.forEach((time, k) => {
          steps[k] = time - last
          last = time
        })
        return steps
      })
      const counts = await page.evaluate(
        () => (window as unknown as { counts: Record<string, number> }).counts,
      )
      const maps = await page.evaluate((plate) => {
        const id = getComputedStyle(document.querySelector(plate)!).backdropFilter.match(
          /#([^)"]+)/,
        )![1]!
        return document.getElementById(id)!.querySelectorAll('feMerge').length
      }, plate)
      await page.mouse.up()
      read[name] = { counts, maps, layout, style, longest: Math.max(...(result as number[])) }
      expect(layout.forced + style.forced, `${name}: forced layouts and style updates`).toBe(0)
      expect(counts.painted, `${name}: maps painted`).toBe(0)
      if (name === 'middle') expect(counts.href, `${name}: maps swapped`).toBe(0)
      else expect(counts.href, `${name}: maps swapped`).toBeLessThanOrEqual(30 * maps)
    }
    evidence[`trace/${platform}`] = read
  })

for (const platform of platforms)
  test(`5. ${platform}: let go, it comes back to rest`, async ({ page }) => {
    const clip = { x: x0 - 20, y: y0 - 10, width: W + 40, height: 56 }
    await open(page, { platform, backdrop: 'picture' })
    await grab(page)
    const at = await sides(page)
    await page.mouse.move((at.left + at.right) / 2 + 40, centre, { steps: 5 })
    await page.mouse.up()
    await page.waitForTimeout(1600)
    const value = await page.getByRole('slider', { name: 'Level' }).getAttribute('aria-valuenow')
    const after = await pixels(page, clip),
      quiet = await page.evaluate(
        (plate) => ({
          backdrop: getComputedStyle(document.querySelector(plate)!).backdropFilter,
          refracting: document
            .querySelector('.meniscus-glass-slider-track')!
            .getAttribute('data-refracting'),
        }),
        plate,
      )
    await open(page, { platform, backdrop: 'picture', value: value! })
    const fresh = await pixels(page, clip)
    let most = 0
    after.data.forEach((level, k) => (most = Math.max(most, Math.abs(level - fresh.data[k]!))))
    evidence[`rest/${platform}`] = { value, quiet, most }
    expect(quiet).toEqual({ backdrop: 'none', refracting: null })
    expect(most, 'as if never held').toBeLessThanOrEqual(1)
  })

for (const platform of platforms)
  test(`6. ${platform}: the track is the thumb's glass and does not show within it`, async ({
    page,
  }) => {
    await open(page, { platform, backdrop: 'ramp', axis: 'x', base: 40, slope: 0.5 })
    await grab(page)
    await page.waitForTimeout(700)
    const filters = await page.evaluate((plate) => {
      const written = (id: string) =>
        document
          .getElementById(id)!
          .innerHTML.replace(/<feImage [^>]*><\/feImage>/g, '')
          .replace(/<feMerge [^>]*>.*?<\/feMerge>/g, '')
          .replace(/<feComposite [^>]*in2="shape"[^>]*><\/feComposite>/g, '')
          .replace(/ (id|scale)="[^"]*"/g, '')
      const thumb = document.querySelector<HTMLElement>('.meniscus-glass-slider-thumb')!
      return {
        track: written(
          getComputedStyle(document.querySelector(plate)!).backdropFilter.match(/#([^)"]+)/)![1]!,
        ),
        thumb: written(thumb.style.getPropertyValue('--refract').match(/#([^)]+)\)/)![1]!),
      }
    }, plate)
    const box = await sides(page),
      middle = (box.left + box.right) / 2
    const face = async () => {
      const { at } = await pixels(page),
        rows: number[] = []
      for (const dy of [-12, -10, -8, -6, -5, 5, 6, 8, 10, 12])
        for (let dx = -4; dx <= 4; dx += 0.5) rows.push(at(middle + dx, centre + dy))
      return rows
    }
    const shown = await face()
    await page.evaluate(
      (plate) => (document.querySelector<HTMLElement>(plate)!.style.visibility = 'hidden'),
      plate,
    )
    await frame(page)
    await frame(page)
    const without = await face()
    const most = Math.max(...shown.map((level, k) => Math.abs(level - without[k]!)))
    await page.mouse.up()
    evidence[`thumb/${platform}`] = { same: filters.track === filters.thumb, most }
    expect(filters.track, "the thumb's material").toBe(filters.thumb)
    expect(most, 'within the face').toBeLessThanOrEqual(1)
  })

test('7. without transparency, without GPU compositing, without motion', async ({ page }) => {
  await open(page, { platform: 'ios', opaque: 'true' })
  const at = await sides(page)
  await page.mouse.move((at.left + at.right) / 2, centre)
  await page.mouse.down()
  await page.waitForTimeout(600)
  const opaque = await page.evaluate((plate) => {
    const element = document.querySelector(plate)
    return element && getComputedStyle(element).backdropFilter
  }, plate)
  await page.mouse.up()
  await open(page, { platform: 'ios', gpu: 'false' })
  await grab(page)
  const displacements = await page.evaluate((plate) => {
    const id = getComputedStyle(document.querySelector(plate)!).backdropFilter.match(
      /#([^)"]+)/,
    )![1]!
    return document.getElementById(id)!.querySelectorAll('feDisplacementMap').length
  }, plate)
  await page.mouse.up()
  await open(page, { platform: 'ios', motion: 'reduced' })
  await grab(page)
  await page.mouse.up()
  await page.waitForTimeout(100)
  const reduced = await page.evaluate(
    (plate) => getComputedStyle(document.querySelector(plate)!).backdropFilter,
    plate,
  )
  evidence.degrade = { opaque, displacements, reduced }
  expect(opaque).toBe('none')
  expect(displacements).toBe(0)
  expect(reduced).toBe('none')
})

test('8. unmounted, it leaves nothing', async ({ page }) => {
  await open(page, { platform: 'ios' })
  await grab(page)
  await page.mouse.up()
  const before = await page.evaluate((plate) => document.querySelectorAll(plate).length, plate)
  const left = await page.evaluate((plate) => {
    ;(window as unknown as { unmount(): void }).unmount()
    return {
      plates: document.querySelectorAll(`${plate}, [data-glass-plate]`).length,
      filters: [...document.querySelectorAll('filter')].filter((filter) =>
        /^meniscus-glass-\d+$/.test(filter.id),
      ).length,
    }
  }, plate)
  evidence.unmount = { before, left }
  expect(before).toBe(1)
  expect(left).toEqual({ plates: 0, filters: 0 })
})

test("9. the track's glass passes the pointer through", async ({ page }) => {
  await open(page, { platform: 'ios' })
  await grab(page)
  const box = await sides(page)
  const hit = await page.evaluate(
    ([x, y, plate]) => {
      const element = document.elementFromPoint(x as number, y as number)!
      return {
        plates: document.querySelectorAll(plate as string).length,
        plate: element.matches(plate as string),
        slider: !!element.closest('[role="slider"]'),
      }
    },
    [box.left - 0.5, centre + 4, plate] as const,
  )
  await page.mouse.up()
  evidence.pointer = hit
  expect(hit).toEqual({ plates: 1, plate: false, slider: true })
})
