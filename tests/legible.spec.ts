import { expect, test, type Locator, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { open, pixel } from './helpers.js'

/*
 * What stays legible over colour (the components page's `chosen` case): Yuki Desktop lays its
 * berry picture under the Mac's controls, and there v0.2.1 all but lost a switch's off track (light),
 * a slider's track, the dark segmented selection, the sidebar's selection, icons and heading, and a
 * destructive label on dark glass. Each is read over three backdrops: the berry red and the leaf
 * green that lie behind Desktop's controls, and grey 128. Desktop's picture (its
 * tests/fixtures/pictures.ts: ground #2e7d32, leaves #7cc242, berries #e8172c → #a50d1d) shows under
 * its controls, sampled from its v0.2.1 renders (settings-look and settings-general, right halves:
 * the median of the reddest and of the greenest tenth of the controls column's pixels), as red
 * (225, 59, 62) and green (92, 151, 59) light, and, the window dimming it, (136, 38, 40) and
 * (61, 97, 42) dark.
 *
 * Two numbers: the contrast ratio (WCAG 2's, from the relative luminance of 8-bit sRGB) and ΔL*
 * (the difference of CIE L*); each bound is on the ratio. A fill (a track, a chip, a row, a glass's
 * face) is read off the screen; ink (a label, an icon) is its computed colour laid over the face it
 * lies on. The bounds are iOS's and the Mac's own, measured with scripts/native-ab (iOS 27.2's
 * controls over the same five backdrops, grey 128 and these four, run once with Increase Contrast
 * too) unless said otherwise:
 *   - a switch's off track: iOS draws it (60, 60, 67) at 0.3 (fitted over the five, within 0.3
 *     levels), 1.73 against the white row it lies on; over the berry it keeps 1.33–1.38;
 *   - a slider's track: black at 0.1 and white at 0.1, 1.25 against the white row, 1.34 against
 *     the dark one (28, 28, 30);
 *   - the dark segmented selection: iOS's with Increase Contrast, (237, 237, 247) at 0.37, stands
 *     out from its track by 1.71 over grey 128, 2.24 over the red and 2.08 over the green (iOS's
 *     own default, at 0.29: 1.54, 1.92, 1.83, all but as v0.2.1's);
 *   - the sidebar's selection: iOS's list selection against its row, systemGray4 on the grouped
 *     row, 1.52 light ((209, 209, 214) on white) and 1.50 dark ((58, 58, 60) on (28, 28, 30)),
 *     UIKit's documented colours;
 *   - the sidebar's icons: the Mac's accent icons against the Mac's own sidebar over grey 128
 *     (2026-12 A/B: 198 light, 82 dark), 2.35 light and 1.95 dark;
 *   - the sidebar's heading: AppKit's secondary label (black 0.5, white 0.55) against the same,
 *     3.52 light and 3.65 dark;
 *   - a destructive label on glass: iOS 27's dialog draws its Delete on its dark glass (255, 156,
 *     159), (221, 32, 35) on its light, against the button's face 1.60, 2.25 and 1.76 dark over
 *     grey, red and green, and 2.15, 1.86 and 2.53 light.
 *
 * Failure cases, written before the code:
 *   1. a switch's off track (light) stands out from the backdrop beside it less than iOS's own does
 *      from its row (1.73) over any of the three;
 *   2. a slider's track beyond its thumb stands out from the backdrop beside it less than iOS's
 *      own does from its row (1.25 light, 1.34 dark);
 *   3. the dark segmented selection stands out from its track less than iOS's with Increase
 *      Contrast does over the same backdrop;
 *   4. the sidebar: (a) the selected row's face against an unselected row's less than iOS's list
 *      selection (1.5); (b) an icon against the row it lies on, selected or not, less than the
 *      Mac's own accent icons (1.95); (c) a group's heading against the glass beside it less than
 *      AppKit's secondary label (3.52);
 *   5. a destructive label on glass against the face beside it less than iOS's Delete on its
 *      glass over the same backdrop;
 *   6. iOS leaves its own: over grey 128 its off track not (108, 108, 110) light or (160, 160, 163)
 *      dark, its slider track not 115 or 140, its dark selection not (158, 158, 163) over a track
 *      of (125, 125, 128); or its light off track over the berry red not iOS's (176, 59, 63).
 * What each case reads is written as its output (legible.json).
 */
type Colour = readonly number[]
const backdrops = {
  light: { red: [225, 59, 62], green: [92, 151, 59], grey: [128, 128, 128] },
  dark: { red: [136, 38, 40], green: [61, 97, 42], grey: [128, 128, 128] },
} as const
type Theme = keyof typeof backdrops
type Backdrop = keyof (typeof backdrops)['light']
const themes = Object.keys(backdrops) as Theme[]

const bounds = {
  switchOff: 1.73,
  sliderTrack: { light: 1.25, dark: 1.34 },
  segmentChip: { red: 2.24, green: 2.08, grey: 1.71 },
  selection: 1.5,
  icon: 1.95,
  heading: 3.52,
  destructive: {
    light: { red: 1.86, green: 2.53, grey: 2.15 },
    dark: { red: 2.25, green: 1.76, grey: 1.6 },
  },
}

const linear = (level: number) => {
  const c = level / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (c: Colour) =>
  0.2126 * linear(c[0]!) + 0.7152 * linear(c[1]!) + 0.0722 * linear(c[2]!)
const lightness = (c: Colour) => {
  const y = luminance(c)
  return y > (6 / 29) ** 3 ? 116 * Math.cbrt(y) - 16 : y * (29 / 3) ** 3
}
/** Two colours' contrast ratio (WCAG 2) and ΔL*. */
const measure = (a: Colour, b: Colour) => {
  const [high, low] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return {
    a,
    b,
    contrast: +((high! + 0.05) / (low! + 0.05)).toFixed(2),
    deltaL: +Math.abs(lightness(a) - lightness(b)).toFixed(1),
  }
}
type Measure = ReturnType<typeof measure>

const box = async (locator: Locator) => (await locator.boundingBox())!
/** Ink: an element's computed colour laid over the face it lies on. */
const ink = (locator: Locator, face: Colour) =>
  locator.evaluate((element, face) => {
    const context = document.createElement('canvas').getContext('2d')!
    context.fillStyle = `rgb(${face.join(' ')})`
    context.fillRect(0, 0, 1, 1)
    context.fillStyle = getComputedStyle(element).color
    context.fillRect(0, 0, 1, 1)
    return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)]
  }, face)
const near = (read: Colour, meant: Colour, within: number) =>
  Math.max(...read.map((level, k) => Math.abs(level - meant[k]!))) <= within

async function openOver(
  page: Page,
  theme: Theme,
  colour: Colour,
  platform: 'macos' | 'ios' = 'macos',
) {
  await open(page, 'chosen', { platform, theme, extra: `rgb=${colour.join(',')}` })
  // The glass has risen in.
  await expect(page.getByRole('button', { name: 'Delete' })).toHaveAttribute(
    'data-refracting',
    'true',
  )
  await page.waitForTimeout(900)
}
/** What `read` reads over each backdrop of the theme, written as the test's output. */
async function over<T>(page: Page, theme: Theme, read: (page: Page) => Promise<T>) {
  const out = {} as Record<Backdrop, T>
  for (const [name, colour] of Object.entries(backdrops[theme])) {
    await openOver(page, theme, colour)
    out[name as Backdrop] = await read(page)
  }
  await writeFile(test.info().outputPath('legible.json'), JSON.stringify(out, null, 2) + '\n')
  return out
}
const atLeast = (read: Record<Backdrop, Measure>, bound: (name: Backdrop) => number) => {
  for (const [name, value] of Object.entries(read))
    expect
      .soft(value.contrast, `${name}: ${JSON.stringify(value)}`)
      .toBeGreaterThanOrEqual(bound(name as Backdrop))
}

const switchOff = async (page: Page) => {
  const toggle = await box(page.getByRole('switch', { name: 'Switch', exact: true }))
  const y = toggle.y + toggle.height / 2
  return measure(
    await pixel(page, toggle.x + toggle.width - 6, y),
    await pixel(page, toggle.x + toggle.width + 8, y),
  )
}
const sliderTrack = async (page: Page) => {
  const track = await box(
    page.getByRole('slider', { name: 'Level' }).locator('.meniscus-glass-slider-track'),
  )
  const x = track.x + track.width * 0.85
  return measure(
    await pixel(page, x, track.y + track.height / 2),
    await pixel(page, x, track.y - 8),
  )
}
const segmentChip = async (page: Page) => {
  const segmented = page.getByRole('radiogroup', { name: 'View' }),
    chip = await box(segmented.locator('.meniscus-glass-segment-thumb')),
    day = await box(segmented.getByRole('radio', { name: 'Day' }))
  return measure(
    await pixel(page, chip.x + 5, chip.y + chip.height / 2),
    await pixel(page, day.x + 4, day.y + day.height / 2),
  )
}
const sidebar = async (page: Page) => {
  const nav = page.getByRole('navigation', { name: 'Places' }),
    home = nav.getByRole('button', { name: 'Home' }),
    photos = nav.getByRole('button', { name: 'Photos' }),
    heading = nav.locator('.meniscus-glass-sidebar-heading'),
    [chosen, other, title] = [await box(home), await box(photos), await box(heading)]
  const selected = await pixel(page, chosen.x + chosen.width - 10, chosen.y + chosen.height / 2),
    face = await pixel(page, other.x + other.width - 10, other.y + other.height / 2),
    glass = await pixel(page, title.x + title.width - 10, title.y + title.height / 2)
  const icons = [
    measure(await ink(home.locator('svg'), selected), selected),
    measure(await ink(photos.locator('svg'), face), face),
  ].sort((a, b) => a.contrast - b.contrast)
  return {
    selection: measure(selected, face),
    icon: icons[0]!,
    heading: measure(await ink(heading, glass), glass),
  }
}
const destructive = async (page: Page) => {
  const button = page.getByRole('button', { name: 'Delete', exact: true }),
    frame = await box(button),
    face = await pixel(page, frame.x + 8, frame.y + frame.height / 2)
  return measure(await ink(button, face), face)
}

test("1. a switch's off track stands out from the backdrop (light)", async ({ page }) => {
  atLeast(await over(page, 'light', switchOff), () => bounds.switchOff)
})

for (const theme of themes)
  test(`2. a slider's track stands out from the backdrop (${theme})`, async ({ page }) => {
    atLeast(await over(page, theme, sliderTrack), () => bounds.sliderTrack[theme])
  })

test('3. the segmented selection stands out from its track (dark)', async ({ page }) => {
  atLeast(await over(page, 'dark', segmentChip), (name) => bounds.segmentChip[name])
})

for (const theme of themes)
  test(`4. the sidebar's selection, icons and heading stand out (${theme})`, async ({ page }) => {
    const read = await over(page, theme, sidebar)
    for (const part of ['selection', 'icon', 'heading'] as const)
      atLeast(
        Object.fromEntries(
          Object.entries(read).map(([name, value]) => [name, value[part]]),
        ) as Record<Backdrop, Measure>,
        () => bounds[part],
      )
  })

for (const theme of themes)
  test(`5. a destructive label on glass is as legible as iOS's red on glass (${theme})`, async ({
    page,
  }) => {
    atLeast(await over(page, theme, destructive), (name) => bounds.destructive[theme][name])
  })

test('6. iOS keeps its own', async ({ page }) => {
  const read: Record<string, unknown> = {}
  for (const theme of themes) {
    await openOver(page, theme, backdrops[theme].grey, 'ios')
    const off = await switchOff(page),
      slider = await sliderTrack(page),
      chip = await segmentChip(page)
    read[theme] = { off: off.a, slider: slider.a, chip: chip.a, track: chip.b }
  }
  await openOver(page, 'light', backdrops.light.red, 'ios')
  read.red = (await switchOff(page)).a
  await writeFile(test.info().outputPath('legible.json'), JSON.stringify(read, null, 2) + '\n')
  const { light, dark } = read as Record<Theme, Record<string, Colour>>
  expect.soft(near(light.off!, [108, 108, 110], 2), `light off ${light.off}`).toBe(true)
  expect.soft(near(dark.off!, [160, 160, 163], 2), `dark off ${dark.off}`).toBe(true)
  expect.soft(near(light.slider!, [115, 115, 115], 2), `light slider ${light.slider}`).toBe(true)
  expect.soft(near(dark.slider!, [140, 140, 140], 2), `dark slider ${dark.slider}`).toBe(true)
  expect.soft(near(dark.chip!, [158, 158, 163], 2), `dark chip ${dark.chip}`).toBe(true)
  expect.soft(near(dark.track!, [125, 125, 128], 2), `dark track ${dark.track}`).toBe(true)
  expect.soft(near(read.red as Colour, [176, 59, 63], 3), `off over red ${read.red}`).toBe(true)
})
