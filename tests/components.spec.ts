import { expect, test, type Locator, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { roles } from '../src/roles.js'
import { carried, expectRole, open } from './helpers.js'

/*
 * The controls of docs/controls.md §2 (src/react), each alone on the components page, on both
 * platforms. Failure cases, written before the controls:
 *   1. a button is not its role's glass: a round, capsule or toolbar Button carries anything but
 *      `control` (or the role given it, `control.round`) on either platform;
 *   2. a press does not grow as the platform's: held at its middle with a mouse, a round button
 *      does not settle at 1.08 (usePress, compact), a capsule or toolbar button at 1.17 on iOS and
 *      1 on the Mac (native: iOS's glass buttons swell, the Mac's keep their size), or no glow
 *      rises where it is held (`--hp`), or let go it does not return to its size;
 *   3. disabled changes the glass, or not the content: a disabled button stops refracting or
 *      carries another material, its content is not at 0.4 opacity, or a press bulges it;
 *   4. selected is not shown: a selected capsule's content is not the accent on iOS, or on the Mac
 *      its face is not the accent under the text's colour (macOS 27's `.glass` toggle when on), a
 *      selected toolbar button has no accent under its content, or either is not `aria-pressed`;
 *   5. a group is not one capsule: a ButtonGroup is not the `bar` glass, or a button in it has a
 *      filter of its own instead of being drawn on the group's (`data-on-glass`);
 *   6. a toolbar is glass, or arrow keys do not move along it: ArrowRight from a button does not
 *      focus the next enabled one (a disabled one is passed over), ArrowLeft the one before, Home
 *      and End the ends;
 *   7. a stepper is not the platform's (measured: scripts/native-ab): it is glass with no role
 *      given; iOS's (UIStepper's) is not 93 by 32, or its fill is none; the Mac's (AppKit's) is not
 *      20 by 24, or its up arrow is not above its down one; + or − does not move the value by its
 *      step; at the top + (at the bottom −) is not disabled with its content at 0.4 opacity; a
 *      half pressed does not light (its background while held is the same as at rest);
 *   8. a field is glass: a TextField or a SearchField on its own carries a material instead of
 *      being the platform's field, or a SearchField is not a search landmark; typing does not
 *      reach onChange; disabled, the input is not disabled or the field not at 0.4 opacity;
 *   9. a tab bar is not the `bar` glass with its selection over it as a sibling (glass inside
 *      glass sees nothing); its selection is glass at rest, or while dragged is not the `thumb`
 *      glass where the platform has one (iOS) or is glass where it has none (the Mac); a click, an
 *      arrow key or a drag let go over another tab does not select that tab;
 *  10. a sidebar is not the `sidebar` glass; its selected row is not `aria-current="page"` or has
 *      no fill, or another row has one;
 *  11. a menu is not the `menu` glass; opened, its first enabled item is not focused; ArrowDown
 *      and ArrowUp do not move along the items, passing over a disabled one and wrapping; Enter
 *      does not choose the item and close the menu, Escape does not close it; a disabled item is
 *      not at 0.4 opacity, or can be chosen; the focused item is not filled (with the accent on
 *      the Mac);
 *  12. a palette is not the `palette` glass, or its input is a glass of its own; typing does not
 *      reach onQuery; ArrowDown does not move the active result (`aria-activedescendant`,
 *      `aria-selected`) or it has no fill; Enter does not choose the active result.
 * The numbers read are written as the test's output (components.json), with a screenshot of each
 * control on each platform.
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(
    test.info().outputPath('components.json'),
    JSON.stringify(evidence, null, 2) + '\n',
  )
})
const platforms = ['ios', 'macos'] as const
const log = (page: Page) => page.getByTestId('log')
const opacity = (locator: Locator) =>
  locator.evaluate((element) => Number(getComputedStyle(element).opacity))
const shot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`) })

// The scale a pressed button settles at, its glow, and its scale once let go.
async function press(page: Page, button: Locator) {
  const box = (await button.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(500)
  const held = await button.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      scale: style.scale === 'none' ? 1 : Number(style.scale.split(' ')[0]),
      glow: Number(style.getPropertyValue('--hp') || 0),
    }
  })
  await page.mouse.up()
  await page.waitForTimeout(700)
  const after = await button.evaluate((element) => getComputedStyle(element).scale)
  return { ...held, after }
}

for (const platform of platforms)
  test(`1–5. buttons and a group (${platform})`, async ({ page }) => {
    await open(page, 'buttons', { platform })
    await page.waitForTimeout(1000)
    await shot(page, `buttons-${platform}`)
    const read: Record<string, unknown> = {}
    const add = page.getByRole('button', { name: 'Add' }),
      torch = page.getByRole('button', { name: 'Torch' }),
      capsule = page.getByRole('button', { name: 'Capsule' }),
      share = page.getByRole('button', { name: 'Share' }),
      disabled = page.getByRole('button', { name: 'Disabled' })
    for (const [button, role] of [
      [add, 'control'],
      [capsule, 'control'],
      [share, 'control'],
      [disabled, 'control'],
      [torch, 'control.round'],
    ] as const)
      await expectRole(button, role, platform, undefined, 0)

    // 2. Pressed.
    for (const [name, button, scale] of [
      ['round', add, 1.08],
      ['capsule', capsule, platform === 'ios' ? 1.17 : 1],
      ['toolbar', share, platform === 'ios' ? 1.17 : 1],
    ] as const) {
      const pressed = await press(page, button)
      read[name] = pressed
      expect(pressed.scale, name).toBeCloseTo(scale, 2)
      expect(pressed.glow, name).toBeGreaterThan(0.9)
      expect(pressed.after, name).toBe('none')
    }

    // 3. Disabled: the content fades, the glass stays.
    await expect(disabled).toBeDisabled()
    await expect(disabled).toHaveAttribute('data-refracting', 'true')
    read.disabledContent = await opacity(disabled.locator('> *').first())
    expect(read.disabledContent).toBeCloseTo(0.4, 5)
    const still = await press(page, disabled)
    expect(still.scale).toBe(1)

    // 4. Selected.
    const selected = page.getByRole('button', { name: 'Selected' })
    await expect(selected).toHaveAttribute('aria-pressed', 'true')
    await expect(share).toHaveAttribute('aria-pressed', 'true')
    // The accent as the button takes it (the platform's: iOS's its own).
    const accent = await selected.evaluate((element) =>
      getComputedStyle(element).getPropertyValue('--accent').trim(),
    )
    const colours = {
      capsule: await selected
        .locator('> *')
        .first()
        .evaluate((element) => getComputedStyle(element).color),
      face: await selected.evaluate((element) => getComputedStyle(element).backgroundColor),
      text: await selected.evaluate((element) =>
        getComputedStyle(element).getPropertyValue('--text-primary').trim(),
      ),
      toolbar: await share
        .locator('> *')
        .first()
        .evaluate((element) => getComputedStyle(element).backgroundColor),
      accent,
    }
    read.selected = colours
    const probe = await page.evaluate((accent) => {
      const element = document.createElement('i')
      element.style.color = accent
      document.body.append(element)
      const colour = getComputedStyle(element).color
      element.remove()
      return colour
    }, accent)
    if (platform === 'macos') {
      expect(colours.face).toBe(probe)
      expect(colours.capsule).toBe(
        await page.evaluate((text) => {
          const element = document.createElement('i')
          element.style.color = text
          document.body.append(element)
          const colour = getComputedStyle(element).color
          element.remove()
          return colour
        }, colours.text),
      )
    } else expect(colours.capsule).toBe(probe)
    expect(colours.toolbar).toBe(probe)

    // 5. A group: one bar of glass, its buttons drawn on it.
    const group = page.getByRole('group', { name: 'Navigation' })
    await expectRole(group, 'bar', platform, undefined, 0)
    for (const name of ['Back', 'Forward']) {
      const button = group.getByRole('button', { name })
      await expect(button).toHaveAttribute('data-on-glass', '')
      expect(await button.evaluate((element) => element.style.getPropertyValue('--refract'))).toBe(
        '',
      )
    }
    evidence[`buttons/${platform}`] = read
  })

test('6. a toolbar is not glass; arrow keys move along it', async ({ page }) => {
  await open(page, 'toolbar', { platform: 'macos' })
  const toolbar = page.getByRole('toolbar', { name: 'Editing' })
  await expect(toolbar).not.toHaveAttribute('data-glass')
  await page.getByRole('button', { name: 'Back' }).focus()
  const focused = async () =>
    page.evaluate(() => document.activeElement?.getAttribute('aria-label'))
  const path: (string | null | undefined)[] = []
  for (const key of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home', 'ArrowLeft']) {
    await page.keyboard.press(key)
    path.push(await focused())
  }
  evidence.toolbar = path
  expect(path).toEqual(['Share', 'Star', 'Share', 'Star', 'Back', 'Star'])
})

for (const platform of platforms)
  test(`7. a stepper (${platform})`, async ({ page }) => {
    await open(page, 'stepper', { platform })
    const stepper = page.getByRole('group', { name: 'Copies' })
    const more = stepper.getByRole('button', { name: 'Increase' }),
      less = stepper.getByRole('button', { name: 'Decrease' })
    const look = await stepper.evaluate((element) => ({
      glass: element.hasAttribute('data-glass'),
      backdrop: getComputedStyle(element).backdropFilter,
      filled: getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)',
      width: element.getBoundingClientRect().width,
      height: element.getBoundingClientRect().height,
    }))
    evidence[`stepper/${platform}/look`] = look
    expect(look).toEqual({
      glass: false,
      backdrop: 'none',
      filled: true,
      ...(platform === 'ios' ? { width: 93, height: 32 } : { width: 20, height: 24 }),
    })
    if (platform === 'macos') {
      const up = (await more.boundingBox())!,
        down = (await less.boundingBox())!
      expect(up.y + up.height).toBeLessThanOrEqual(down.y)
    }
    await more.click()
    await expect(log(page)).toHaveText('3')
    await expect(more).toBeDisabled()
    expect(await opacity(more.locator('> *').first())).toBeCloseTo(0.4, 5)
    await less.click()
    await less.click()
    await less.click()
    await expect(log(page)).toHaveText('0')
    await expect(less).toBeDisabled()
    await expect(more).toBeEnabled()
    // Pressed, the half lights.
    const rest = await more.evaluate((element) => getComputedStyle(element).backgroundColor)
    const box = (await more.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    const lit = await more.evaluate((element) => getComputedStyle(element).backgroundColor)
    await page.mouse.up()
    evidence[`stepper/${platform}`] = { rest, lit }
    expect(lit).not.toBe(rest)
    await shot(page, `stepper-${platform}`)
  })

for (const platform of platforms)
  test(`8. text and search fields (${platform})`, async ({ page }) => {
    await open(page, 'fields', { platform })
    const name = page.getByRole('textbox', { name: 'Name' }),
      search = page.getByRole('searchbox', { name: 'Search' }),
      locked = page.getByRole('textbox', { name: 'Locked' })
    const frame = (input: Locator) => page.locator('.meniscus-glass-field').filter({ has: input })
    for (const input of [name, search, locked])
      await expect(frame(input)).not.toHaveAttribute('data-glass')
    await expect(page.getByRole('search')).toHaveClass(/\bmeniscus-glass-field\b/)
    await name.fill('Ada')
    await expect(log(page)).toHaveText('name:Ada')
    await search.fill('glass')
    await expect(log(page)).toHaveText('search:glass')
    await expect(locked).toBeDisabled()
    expect(await opacity(frame(locked))).toBeCloseTo(0.4, 5)
    await shot(page, `fields-${platform}`)
  })

for (const platform of platforms)
  test(`9. a tab bar (${platform})`, async ({ page }) => {
    await open(page, 'tabbar', { platform })
    const bar = page.getByRole('tablist', { name: 'Sections' })
    const glass = bar.locator('> [data-role="bar"]'),
      thumb = bar.locator('> [data-role="thumb"]')
    await expectRole(glass, 'bar', platform)
    // Siblings, the thumb above the bar's glass.
    expect(
      await bar.evaluate((element) =>
        [...element.children].map((child) => child.getAttribute('data-role')).slice(0, 2),
      ),
    ).toEqual(['bar', 'thumb'])
    await expect(thumb).not.toHaveAttribute('data-refracting')
    await shot(page, `tabbar-${platform}`)

    await bar.getByRole('tab', { name: 'Browse' }).click()
    await expect(bar.getByRole('tab', { name: 'Browse' })).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('ArrowRight')
    await expect(bar.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true')
    await expect(log(page)).toHaveText('profile')

    // Dragged from the selection to the last tab: the thumb is the `thumb` glass while held, or
    // stays plain where that names none.
    const from = (await bar.getByRole('tab', { name: 'Profile' }).boundingBox())!,
      to = (await bar.getByRole('tab', { name: 'Search' }).boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    await page.mouse.move(from.x + from.width / 2 + 10, from.y + from.height / 2, { steps: 3 })
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 })
    const material = roles.thumb[platform]
    const lens = material && (await carried(thumb, material, { images: false, settle: 300 }))
    if (!lens) {
      await page.waitForTimeout(300)
      await expect(thumb).not.toHaveAttribute('data-refracting')
    }
    await shot(page, `tabbar-held-${platform}`)
    await page.mouse.up()
    if (lens) expect(lens.shown.filter).toBe(lens.meant.filter)
    await expect(bar.getByRole('tab', { name: 'Search' })).toHaveAttribute('aria-selected', 'true')
    await expect(thumb).not.toHaveAttribute('data-refracting', { timeout: 3000 })
  })

for (const platform of platforms)
  test(`10. a sidebar (${platform})`, async ({ page }) => {
    await open(page, 'sidebar', { platform })
    const sidebar = page.getByRole('navigation', { name: 'Places' })
    await expectRole(sidebar, 'sidebar', platform)
    await sidebar.getByRole('button', { name: 'Photos' }).click()
    const rows = await sidebar.getByRole('button').evaluateAll((buttons) =>
      buttons.map((button) => ({
        name: button.textContent,
        current: button.getAttribute('aria-current'),
        fill: getComputedStyle(button).backgroundColor,
      })),
    )
    evidence[`sidebar/${platform}`] = rows
    for (const row of rows) {
      const clear = row.fill === 'rgba(0, 0, 0, 0)'
      expect(row.current === 'page', row.name!).toBe(row.name === 'Photos')
      expect(clear, row.name!).toBe(row.name !== 'Photos')
    }
    await shot(page, `sidebar-${platform}`)
  })

for (const platform of platforms)
  test(`11. a menu (${platform})`, async ({ page }) => {
    await open(page, 'menu', { platform })
    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('menu', { name: 'Edit' })
    await expectRole(menu, 'menu', platform)
    const focused = () => page.evaluate(() => document.activeElement?.textContent)
    await expect.poll(focused).toBe('Copy')
    const path: (string | null | undefined)[] = []
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowUp']) {
      await page.keyboard.press(key)
      path.push(await focused())
    }
    expect(path).toEqual(['Delete', 'Copy', 'Delete'])
    const paste = menu.getByRole('menuitem', { name: 'Paste' })
    await expect(paste).toHaveAttribute('aria-disabled', 'true')
    expect(await opacity(paste)).toBeCloseTo(0.4, 5)
    await paste.click({ force: true })
    await expect(log(page)).not.toHaveText('paste')
    // The focused item is filled with the accent.
    const fill = await menu
      .getByRole('menuitem', { name: 'Delete' })
      .evaluate((element) => getComputedStyle(element).backgroundColor)
    const accent = await page.evaluate(() => {
      const element = document.createElement('i')
      element.style.color = getComputedStyle(document.body).getPropertyValue('--accent')
      document.body.append(element)
      return getComputedStyle(element).color
    })
    evidence[`menu/${platform}`] = { path, fill, accent }
    if (platform === 'macos') expect(fill).toBe(accent)
    else expect(fill).not.toBe('rgba(0, 0, 0, 0)')
    await shot(page, `menu-${platform}`)
    await page.keyboard.press('Enter')
    await expect(log(page)).toHaveText('delete')
    await expect(menu).toHaveCount(0)
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.getByRole('menu')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('menu')).toHaveCount(0)
  })

for (const platform of platforms)
  test(`12. a palette (${platform})`, async ({ page }) => {
    await open(page, 'palette', { platform })
    const palette = page.getByRole('dialog', { name: 'Spotlight' })
    await expectRole(palette, 'palette', platform)
    const input = palette.getByRole('combobox')
    expect(await palette.locator('[data-glass]').count()).toBe(0)
    await input.fill('ca')
    await expect(log(page)).toHaveText('query:ca')
    const options = palette.getByRole('option')
    await expect(options).toHaveText(['Calendar', 'Calculator', 'Camera'].map((t) => new RegExp(t)))
    await expect(options.first()).toHaveAttribute('aria-selected', 'true')
    await input.press('ArrowDown')
    const active = await input.getAttribute('aria-activedescendant')
    await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true')
    expect(active).toBe(await options.nth(1).getAttribute('id'))
    const fills = await options.evaluateAll((items) =>
      items.map((item) => getComputedStyle(item).backgroundColor),
    )
    evidence[`palette/${platform}`] = { active, fills }
    expect(fills[1]).not.toBe('rgba(0, 0, 0, 0)')
    expect(fills[0]).toBe('rgba(0, 0, 0, 0)')
    await shot(page, `palette-${platform}`)
    await input.press('Enter')
    await expect(log(page)).toHaveText('open:calculator')
  })
