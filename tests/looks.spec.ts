import { expect, test, type Locator, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { colourless } from '../src/material.js'
import { materials } from '../src/materials.js'
import { carried, open, pixel } from './helpers.js'

/*
 * The looks a Mac app may take from iOS (src/react/platform.ts GlassLooks) and the fixes the same
 * change made to what a Mac app draws, on the components page's `looks` case. Failure cases,
 * written before the code:
 *   1. without GlassLooks a control is not its platform's own: on either platform a segmented
 *      control, a switch, a slider or a sidebar marks a `data-look` other than its
 *      `data-platform`, or the Mac's switch in a group of settings is not its small one (36 by 16);
 *   2. a look chosen leaks: choosing the segmented control's look changes another control's, or
 *      the segmented control's `data-platform` is no longer the Mac's;
 *   3. iOS's segmented control in a Mac app is not iOS's at the Mac's density: not a capsule 28
 *      tall; its track over grey 30 other than iOS's fill (118, 118, 128 at 0.12; 0.24 dark); its
 *      selection not a chip 2pt in, white (light) or [237, 237, 247] at 0.29 over the track
 *      (dark); its selected label not the text's colour, semibold, 13pt; held, its thumb not
 *      iOS's glass (`ios.lens`);
 *   4. iOS's switch in a Mac app is not iOS's at the Mac's density: not 54 by 24 with a 32 by 20
 *      thumb 2pt in, alone and in a group of settings alike; off, its track over grey 128 other
 *      than iOS's (0, 0, 10 at 0.16; 240, 240, 255 at 0.28 dark); on, its track not iOS's green or
 *      its thumb not 2pt from the end; its thumb casting a shadow at rest (the Mac's darkens the
 *      backdrop below the track); held, its thumb not iOS's glass;
 *   5. iOS's slider in a Mac app is not iOS's at the Mac's density: its thumb at rest not a 32 by
 *      20 capsule, or not white in the dark (the Mac's is 237); its fill not the Mac's accent
 *      (iOS's own is lighter); held, its thumb not 50 by 32, or not iOS's glass
 *      (`ios.slider.lens`);
 *   6. iOS's sidebar selection in a Mac app is not the Mac's neutral one: the selected row over
 *      the sidebar not black at 0.08 (white at 0.16 dark) over an unselected row's face, or with
 *      any colour; its label not the text's colour (an unselected row's), or not semibold; its
 *      icon not the accent; its
 *      rows not the Mac's 32 tall;
 *   7. under GlassPlatform ios a look changes anything: every look named the Mac's, a control
 *      marks a `data-look` other than ios, or the switch is not iOS's 63 by 28;
 *   8. a destructive button's glass passes its backdrop's colour: over a saturated red its face
 *      beside its label is not grey (its channels within 3 levels) in either appearance, while a
 *      secondary button's beside it is coloured; over grey 128 its face is not a secondary's; or
 *      it carries anything but the `control` glass with no colour (colourless);
 *   9. the thick tier in the dark is not neutral: a palette's face over grey 128 has colour (its
 *      channels further apart than 2 levels; Yuki Desktop's old dark blue left 14);
 *  10. a slider in a group of settings lies off its label's line: its track's middle more than a
 *      point from the middle of the label's first line (the switch's is on it);
 *  11. a Mac sheet (not glass: an opaque face) shrinks away as nothing: its withdrawing copy does
 *      not carry the sheet's `data-platform` and `data-role`, or its face is not the sheet's
 *      (Yuki Desktop: a sheet withdraws from the size it had);
 *  12. a palette opens a result that was not chosen: once the result chosen (by Enter, by the
 *      keys or the pointer) is gone, another is active, so that a second Enter opens it (Yuki
 *      Desktop: a result that failed to open and went must not hand Enter to the next); or with
 *      none active, ArrowDown does not reach the first and ArrowUp the last, or a new query does
 *      not make the first active;
 *  13. a Mac pop-up in a group of settings is not as wide as its choice (SwiftUI's grouped Form,
 *      measured once beside the A/B: docs/controls.md): with a longer option not chosen, its
 *      value's end lies more than 2 points off 11.5 before its chevrons' circle (the native's ink
 *      13), or its width does not follow the choice.
 * What each case reads is written as the test's output (looks.json), with a screenshot of the
 * case in each look and appearance.
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('looks.json'), JSON.stringify(evidence, null, 2) + '\n')
})

const themes = ['light', 'dark'] as const
const box = async (locator: Locator) => (await locator.boundingBox())!
const style = (locator: Locator, property: string) =>
  locator.evaluate(
    (element, property) => getComputedStyle(element).getPropertyValue(property),
    property,
  )
// A colour the page resolves (a token's value) as the computed style writes it.
const colourOf = (page: Page, value: string) =>
  page.evaluate((value) => {
    const element = document.createElement('i')
    element.style.color = value
    document.body.append(element)
    const colour = getComputedStyle(element).color
    element.remove()
    return colour
  }, value)
const token = (page: Page, name: string) =>
  page.evaluate((name) => getComputedStyle(document.body).getPropertyValue(name).trim(), name)
const over = (top: readonly number[], alpha: number, under: readonly number[]) =>
  top.map((level, k) => level * alpha + under[k]! * (1 - alpha))
const near = (read: number[], meant: readonly number[], within = 2) =>
  Math.max(...read.map((level, k) => Math.abs(level - meant[k]!))) <= within
const chroma = (read: number[]) => Math.max(...read) - Math.min(...read)

const controls = (page: Page) => ({
  segmented: page.getByRole('radiogroup', { name: 'View' }),
  switch: page.getByRole('switch', { name: 'Switch', exact: true }),
  grouped: page.getByRole('switch', { name: 'Grouped switch' }),
  slider: page.getByRole('slider', { name: 'Level' }),
  sidebar: page.getByRole('navigation', { name: 'Places' }),
})
const marks = async (page: Page) =>
  Object.fromEntries(
    await Promise.all(
      Object.entries(controls(page)).map(async ([name, control]) => [
        name,
        [await control.getAttribute('data-platform'), await control.getAttribute('data-look')],
      ]),
    ),
  ) as Record<string, [string, string]>
// A thumb held down: its glass, as it carries it, against `material` laid at its size.
async function heldGlass(
  page: Page,
  at: { x: number; y: number },
  thumb: Locator,
  material: 'ios.lens' | 'ios.slider.lens',
) {
  await page.mouse.move(at.x, at.y)
  await page.mouse.down()
  const read = await carried(thumb, material, { images: false })
  await page.mouse.up()
  await page.waitForTimeout(600)
  return read.shown.filter === read.meant.filter
}

test('1–2. without GlassLooks each control is its platform’s; a look chosen is that control’s alone', async ({
  page,
}) => {
  const read: Record<string, unknown> = {}
  for (const platform of ['macos', 'ios'] as const) {
    await open(page, 'looks', { platform })
    read[platform] = await marks(page)
    for (const [name, [drawn, look]] of Object.entries(read[platform] as Record<string, string[]>))
      expect([drawn, look], name).toEqual([platform, platform])
  }
  await open(page, 'looks', { platform: 'macos' })
  const grouped = await box(controls(page).grouped)
  read.grouped = [grouped.width, grouped.height]
  expect(read.grouped, 'the Mac’s small switch in a group').toEqual([36, 16])
  await open(page, 'looks', { platform: 'macos', extra: 'looks=segmented' })
  read.chosen = await marks(page)
  expect(read.chosen).toEqual({
    segmented: ['macos', 'ios'],
    switch: ['macos', 'macos'],
    grouped: ['macos', 'macos'],
    slider: ['macos', 'macos'],
    sidebar: ['macos', 'macos'],
  })
  evidence.marks = read
})

for (const theme of themes)
  test(`3. iOS's segmented control in a Mac app (${theme})`, async ({ page }) => {
    await open(page, 'looks', { platform: 'macos', theme, extra: 'looks=segmented&grey=30' })
    await page.waitForTimeout(600)
    await page.screenshot({ path: test.info().outputPath(`looks-ios-${theme}.png`) })
    const segmented = controls(page).segmented,
      track = await box(segmented),
      day = await box(segmented.getByRole('radio', { name: 'Day' })),
      week = segmented.getByRole('radio', { name: 'Week' }),
      selected = await box(week),
      thumb = segmented.locator('.meniscus-glass-segment-thumb'),
      chip = await box(thumb)
    const read = {
      height: track.height,
      radius: parseFloat(await style(segmented, 'border-top-left-radius')),
      track: await pixel(page, day.x + 4, day.y + day.height / 2),
      chip: [chip.x - selected.x, chip.y - track.y, selected.width - chip.width, chip.height],
      face: await pixel(page, chip.x + 5, chip.y + chip.height / 2),
      label: {
        colour: await style(week, 'color'),
        weight: await style(week, 'font-weight'),
        size: await style(week, 'font-size'),
      },
      lens: false,
    }
    read.lens = await heldGlass(
      page,
      { x: selected.x + selected.width / 2, y: selected.y + selected.height / 2 },
      thumb,
      'ios.lens',
    )
    evidence[`segmented/${theme}`] = read
    expect(read.height).toBe(28)
    expect(read.radius).toBeGreaterThanOrEqual(14)
    const fill = over([118, 118, 128], theme === 'dark' ? 0.24 : 0.12, [30, 30, 30])
    expect(near(read.track, fill), `track ${read.track} ≈ ${fill}`).toBe(true)
    // 2pt in from the segment as the layout rounds it (offsetLeft, offsetWidth), within half a point.
    for (const [k, meant] of [2, 2, 4, 24].entries())
      expect(Math.abs(read.chip[k]! - meant), `chip ${read.chip}`).toBeLessThanOrEqual(0.5)
    const face = theme === 'dark' ? over([237, 237, 247], 0.29, fill) : [255, 255, 255]
    expect(near(read.face, face), `chip ${read.face} ≈ ${face}`).toBe(true)
    expect(read.label).toEqual({
      colour: await colourOf(page, await token(page, '--text-primary')),
      weight: '600',
      size: '13px',
    })
    expect(read.lens, 'held, iOS’s lens').toBe(true)
  })

for (const theme of themes)
  test(`4. iOS's switch in a Mac app (${theme})`, async ({ page }) => {
    const read: Record<string, unknown> = {}
    await open(page, 'looks', { platform: 'macos', theme, extra: 'looks=switch&grey=128' })
    await page.waitForTimeout(600)
    const { switch: alone, grouped } = controls(page)
    for (const [name, control] of [
      ['alone', alone],
      ['grouped', grouped],
    ] as const) {
      const outer = await box(control),
        thumb = await box(control.locator('.meniscus-glass-toggle-thumb'))
      read[name] = {
        size: [outer.width, outer.height],
        thumb: [thumb.width, thumb.height, thumb.x - outer.x, thumb.y - outer.y],
      }
      expect(read[name], name).toEqual({ size: [54, 24], thumb: [32, 20, 2, 2] })
    }
    const off = await box(alone),
      thumb = await box(alone.locator('.meniscus-glass-toggle-thumb'))
    read.off = await pixel(page, off.x + off.width - 6, off.y + off.height / 2)
    read.below = await pixel(page, thumb.x + thumb.width / 2, off.y + off.height + 3)
    read.lens = await heldGlass(
      page,
      { x: thumb.x + 10, y: thumb.y + thumb.height / 2 },
      alone.locator('.meniscus-glass-toggle-thumb'),
      'ios.lens',
    )

    await open(page, 'looks', { platform: 'macos', theme, extra: 'looks=switch&grey=128&on=true' })
    await expect(alone).toHaveAttribute('aria-checked', 'true')
    await page.waitForTimeout(600)
    const on = await box(alone),
      moved = await box(alone.locator('.meniscus-glass-toggle-thumb'))
    read.on = await pixel(page, on.x + 6, on.y + on.height / 2)
    read.endGap = +(on.x + on.width - (moved.x + moved.width)).toFixed(2)
    evidence[`switch/${theme}`] = read

    const track =
      theme === 'dark'
        ? over([240, 240, 255], 0.28, [128, 128, 128])
        : over([0, 0, 10], 0.16, [128, 128, 128])
    expect(near(read.off as number[], track), `off ${read.off} ≈ ${track}`).toBe(true)
    expect(
      near(read.below as number[], [128, 128, 128], 1),
      `no shadow at rest: ${read.below}`,
    ).toBe(true)
    const green = theme === 'dark' ? [48, 209, 88] : [52, 199, 89]
    expect(near(read.on as number[], green), `on ${read.on}`).toBe(true)
    expect(read.endGap).toBe(2)
    expect(read.lens, 'held, iOS’s lens').toBe(true)
  })

test('4. the Mac’s own switch casts its shadow below the track (what case 4 tells apart)', async ({
  page,
}) => {
  await open(page, 'looks', { platform: 'macos', extra: 'grey=128' })
  await page.waitForTimeout(600)
  const alone = controls(page).switch,
    outer = await box(alone),
    thumb = await box(alone.locator('.meniscus-glass-toggle-thumb'))
  const below = await pixel(page, thumb.x + thumb.width / 2, outer.y + outer.height + 3)
  evidence['switch/mac-below'] = below
  expect(Math.max(...below)).toBeLessThanOrEqual(126)
})

for (const theme of themes)
  test(`5. iOS's slider in a Mac app (${theme})`, async ({ page }) => {
    await open(page, 'looks', { platform: 'macos', theme, extra: 'looks=slider&grey=128' })
    await page.waitForTimeout(600)
    const slider = controls(page).slider,
      thumb = slider.locator('.meniscus-glass-slider-thumb'),
      track = await box(slider.locator('.meniscus-glass-slider-track')),
      rest = await box(thumb)
    const read = {
      rest: [rest.width, rest.height, parseFloat(await style(thumb, 'border-top-left-radius'))],
      face: await pixel(page, rest.x + rest.width / 2, rest.y + rest.height / 2),
      fill: await pixel(page, track.x + 4, track.y + track.height / 2),
      accent: await token(page, '--accent'),
      held: [] as number[],
      lens: false,
    }
    await page.mouse.move(rest.x + rest.width / 2, rest.y + rest.height / 2)
    await page.mouse.down()
    await page.waitForTimeout(700)
    const held = await box(thumb)
    read.held = [held.width, held.height]
    await page.mouse.up()
    await page.waitForTimeout(900)
    read.lens = await heldGlass(
      page,
      { x: rest.x + rest.width / 2, y: rest.y + rest.height / 2 },
      thumb,
      'ios.slider.lens',
    )
    evidence[`slider/${theme}`] = read
    expect(read.rest).toEqual([32, 20, 10])
    expect(near(read.face, [255, 255, 255]), `thumb ${read.face}`).toBe(true)
    expect(near(read.fill, [0, 122, 255]), `fill ${read.fill}, the Mac’s accent`).toBe(true)
    expect(read.held).toEqual([50, 32])
    expect(read.lens, 'held, iOS’s lens').toBe(true)
  })

for (const theme of themes)
  test(`6. iOS's sidebar selection in a Mac app (${theme})`, async ({ page }) => {
    await open(page, 'looks', { platform: 'macos', theme, extra: 'looks=sidebar&grey=128' })
    await page.waitForTimeout(900)
    const sidebar = controls(page).sidebar,
      home = sidebar.getByRole('button', { name: 'Home' }),
      photos = sidebar.getByRole('button', { name: 'Photos' })
    const [chosen, other] = [await box(home), await box(photos)]
    const read = {
      heights: [chosen.height, other.height],
      selected: await pixel(page, chosen.x + chosen.width - 10, chosen.y + chosen.height / 2),
      face: await pixel(page, other.x + other.width - 10, other.y + other.height / 2),
      label: await style(home, 'color'),
      unselected: await style(photos, 'color'),
      weight: await style(home, 'font-weight'),
      icon: await style(home.locator('svg'), 'color'),
    }
    evidence[`sidebar/${theme}`] = read
    expect(read.heights).toEqual([32, 32])
    const meant =
      theme === 'dark' ? over([255, 255, 255], 0.16, read.face) : over([0, 0, 0], 0.08, read.face)
    expect(near(read.selected, meant), `selected ${read.selected} ≈ ${meant}`).toBe(true)
    expect(chroma(read.selected), 'neutral').toBeLessThanOrEqual(chroma(read.face) + 2)
    // The text's colour as the sidebar sets it: an unselected row's.
    expect(read.label).toBe(read.unselected)
    expect(read.weight).toBe('600')
    expect(read.icon).toBe(await colourOf(page, await token(page, '--accent')))
  })

test('7. under GlassPlatform ios the looks change nothing', async ({ page }) => {
  await open(page, 'looks', {
    platform: 'ios',
    extra: 'looks=segmented:macos,switch:macos,slider:macos,sidebar:macos',
  })
  const read = await marks(page),
    toggle = await box(controls(page).switch)
  evidence.ios = { read, switch: [toggle.width, toggle.height] }
  for (const [name, [drawn, look]] of Object.entries(read))
    expect([drawn, look], name).toEqual(['ios', 'ios'])
  expect([toggle.width, toggle.height]).toEqual([63, 28])
})

for (const theme of themes)
  test(`8. a destructive button's glass passes no colour (${theme})`, async ({ page }) => {
    const read: Record<string, unknown> = {}
    const face = async (name: string) => {
      const button = await box(page.getByRole('button', { name, exact: true }))
      return pixel(page, button.x + 8, button.y + button.height / 2)
    }
    for (const backdrop of ['rgb=200,40,40', 'grey=128']) {
      await open(page, 'looks', { platform: 'macos', theme, extra: backdrop })
      await expect(page.getByRole('button', { name: 'Delete' })).toHaveAttribute(
        'data-refracting',
        'true',
      )
      await page.waitForTimeout(900)
      read[backdrop] = { destructive: await face('Delete'), secondary: await face('Keep') }
    }
    const shown = await carried(page.getByRole('button', { name: 'Delete' }), 'macos.button')
    read.carries = shown.shown.filter !== shown.meant.filter
    evidence[`destructive/${theme}`] = read
    const red = read['rgb=200,40,40'] as Record<string, number[]>,
      grey = read['grey=128'] as Record<string, number[]>
    expect(chroma(red.destructive!), `destructive ${red.destructive}`).toBeLessThanOrEqual(3)
    expect(chroma(red.secondary!), `secondary ${red.secondary}`).toBeGreaterThanOrEqual(20)
    expect(
      near(grey.destructive!, grey.secondary!, 1),
      `${grey.destructive} ≈ ${grey.secondary}`,
    ).toBe(true)
    expect(read.carries, 'not the control glass as it is').toBe(true)
  })

test('8. a destructive button carries the control glass with no colour', async ({ page }) => {
  await open(page, 'looks', { platform: 'macos' })
  const read = await carried(
    page.getByRole('button', { name: 'Delete' }),
    colourless(materials['macos.button']),
  )
  expect(read.shown).toEqual(read.meant)
})

test('9. the thick tier in the dark is neutral', async ({ page }) => {
  await open(page, 'palette', { platform: 'macos', theme: 'dark', extra: 'grey=128' })
  const palette = page.getByRole('dialog', { name: 'Spotlight' })
  await expect(palette).toHaveAttribute('data-refracting', 'true')
  await page.waitForTimeout(900)
  const frame = await box(palette),
    face = await pixel(page, frame.x + frame.width - 30, frame.y + 26)
  evidence.palette = face
  expect(chroma(face), `palette ${face}`).toBeLessThanOrEqual(2)
})

test('10. a slider in a group of settings lies on its label’s line', async ({ page }) => {
  await open(page, 'looks', { platform: 'macos' })
  const row = page.locator('.meniscus-glass-settings-row').filter({ hasText: 'Blur' }),
    label = await box(row.locator('.meniscus-glass-settings-label')),
    track = await box(row.locator('.meniscus-glass-slider-track')),
    toggle = await box(controls(page).grouped),
    switchLabel = await box(
      page
        .locator('.meniscus-glass-settings-row')
        .filter({ hasText: 'Grouped' })
        .locator('.meniscus-glass-settings-label'),
    )
  const read = {
    slider: +(track.y + track.height / 2 - (label.y + 11)).toFixed(2),
    switch: +(toggle.y + toggle.height / 2 - (switchLabel.y + 11)).toFixed(2),
  }
  evidence.settings = read
  expect(Math.abs(read.switch), 'the switch on its label’s line').toBeLessThanOrEqual(1)
  expect(Math.abs(read.slider), 'the slider on its label’s line').toBeLessThanOrEqual(1)
})

for (const theme of themes)
  test(`11. a Mac sheet withdraws as itself (${theme})`, async ({ page }) => {
    await open(page, 'panels', { platform: 'macos', theme })
    await page.getByRole('button', { name: 'Open sheet' }).click()
    const sheet = page.getByRole('dialog', { name: 'Sheet' })
    await expect(sheet).toBeVisible()
    await page.waitForTimeout(600)
    const shown = await sheet.evaluate((element) => ({
      platform: element.dataset.platform,
      role: element.dataset.role,
      glass: element.dataset.glass,
      background: getComputedStyle(element).backgroundColor,
    }))
    await page.keyboard.press('Escape')
    const copy = page.locator('[data-withdrawing]')
    await expect(copy).toHaveCount(1)
    const withdrawing = await copy.evaluate((element) => ({
      platform: (element as HTMLElement).dataset.platform,
      role: (element as HTMLElement).dataset.role,
      glass: (element as HTMLElement).dataset.glass,
      background: getComputedStyle(element).backgroundColor,
    }))
    evidence[`withdraw/${theme}`] = { shown, withdrawing }
    expect(shown.glass, 'the Mac sheet is not glass').toBeUndefined()
    expect(withdrawing).toEqual(shown)
  })

test('12. a palette whose chosen result is gone has none active', async ({ page }) => {
  await open(page, 'search', { platform: 'macos' })
  const palette = page.getByRole('dialog', { name: 'Search' }),
    field = palette.getByRole('combobox'),
    output = page.locator('output'),
    active = palette.locator('[role="option"][aria-selected="true"]'),
    drop = (id: string) =>
      page.evaluate((id) => (window as unknown as { drop(id: string): void }).drop(id), id)
  await expect(active).toHaveAttribute('data-id', 'message-0')
  const read: Record<string, unknown> = {}
  // The first, active as it opens, chosen by Enter; it fails to open and is gone.
  await page.keyboard.press('Enter')
  await expect(output).toHaveText('run:message-0')
  await drop('message-0')
  await expect(palette.getByRole('option', { name: /Which details/ })).toHaveCount(0)
  read.afterEnter = await active.count()
  expect(read.afterEnter, 'none active once the chosen is gone').toBe(0)
  await expect(field).not.toHaveAttribute('aria-activedescendant')
  await page.evaluate(() => (document.querySelector('output')!.textContent = ''))
  await page.keyboard.press('Enter')
  await page.waitForTimeout(200)
  read.secondEnter = await output.textContent()
  expect(read.secondEnter, 'a second Enter opens nothing').toBe('')
  // From none: ArrowDown reaches the first, ArrowUp the last.
  await page.keyboard.press('ArrowDown')
  await expect(active).toHaveAttribute('data-id', 'message-1')
  // One chosen by the keys, gone: none again; ArrowUp then reaches the last.
  await drop('message-1')
  await expect(active).toHaveCount(0)
  await page.keyboard.press('ArrowUp')
  read.up = await active.getAttribute('data-id')
  expect(read.up).toBe('Open files')
  // A new query: the first.
  await drop('Open files')
  await expect(active).toHaveCount(0)
  await field.fill('desktop')
  await expect(active).toHaveAttribute('data-id', 'work-1')
  evidence['palette/gone'] = read
})

for (const theme of themes)
  test(`13. a Mac pop-up in a group of settings is as wide as its choice (${theme})`, async ({
    page,
  }) => {
    const read: Record<string, { width: number; gap: number }> = {}
    for (const route of ['short', 'long']) {
      await open(page, 'looks', { platform: 'macos', theme, extra: `route=${route}` })
      const select = page.getByRole('combobox', { name: 'Route' }),
        frame = await box(select.locator('..')),
        // Its value's end, as the text lies within the <select>: its width less its padding.
        end = await select.evaluate((element) => {
          const style = getComputedStyle(element),
            range = document.createElement('span')
          range.textContent = (element as HTMLSelectElement).selectedOptions[0]!.text
          range.style.font = style.font
          range.style.position = 'fixed'
          document.body.append(range)
          const width = range.getBoundingClientRect().width
          range.remove()
          const box = element.getBoundingClientRect()
          return box.left + parseFloat(style.paddingLeft) + width
        }),
        circle = frame.x + frame.width - 3 - 20
      read[route] = { width: frame.width, gap: +(circle - end).toFixed(2) }
    }
    evidence[`select/${theme}`] = read
    const short = read.short!,
      long = read.long!
    expect(Math.abs(short.gap - 11.5), `short ${short.gap}`).toBeLessThanOrEqual(2)
    expect(Math.abs(long.gap - 11.5), `long ${long.gap}`).toBeLessThanOrEqual(2)
    expect(long.width - short.width, 'as wide as its choice').toBeGreaterThan(100)
  })
