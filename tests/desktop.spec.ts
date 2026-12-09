import { expect, test, type Locator, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { open } from './helpers.js'

/*
 * What Yuki Desktop found once it drew its window with the package's components (the window set
 * beside v0.1.1's, where it drew its own, and its glass E2E): where the new look is worse, the old
 * one is the measure (demo/components cases rolemenu, cancel, search, shell, borderless, frame).
 * Failure cases, written before the code:
 *   1. a menu item with an avatar and a detail is laid out wrong: the avatar (a span) is stretched
 *      past its own 32pt, the check is not in the leading gutter before it, centred on the row,
 *      the text does not start 8pt after the avatar, or its detail does not start where its title
 *      does;
 *   2. a menu opened by a click fills an item with the accent (its first, given the focus); the
 *      keys or the pointer moving to an item do not fill it with the accent;
 *   3. a menu's rows are not the Mac's: a one-line row is not 24pt tall or the menu's padding not
 *      5pt (macOS 27's, measured by the native A/B, scripts/native-ab; Yuki Desktop's before were
 *      22 and 6), or a row with a detail and a 32pt avatar is not 40;
 *   4. a menu taller than the window runs past it: its bottom is below the window's, it does not
 *      scroll, or End does not bring its last item into view;
 *   5. a sheet on the Mac is not the window's opaque face, as macOS 27's is (measured by the
 *      native A/B, scripts/native-ab; Yuki Desktop's before was a thick glass, 26pt round, under a
 *      shadow): dark or light, the page's text shows through it at all, or it is glass; its corner
 *      is not 16pt; it lies more than a point off the window's centre; it casts a shadow;
 *   6. transparency off leaves a pane see-through: with `data-opaque`, a sheet (iOS's, glass; the
 *      Mac's is opaque already), a palette, a menu, a floating sidebar, a card or a composer keeps
 *      a backdrop filter or a fill less than opaque, the page's text shows through a sheet at all,
 *      or a secondary button has no fill or no edge;
 *   7. a floating sidebar shows the page through (more than 16 levels over its text, dark or
 *      light) or is not the thick tier (a 32pt blur); on Windows or Linux (`data-platform` win32
 *      or linux on the root) a sidebar is glass, a floating one is not opaque or casts no shadow,
 *      or one beside the content has no hairline at its end;
 *   8. a palette's active result shows no Return key at its end, or another result shows one; the
 *      palette does not swell in as it opens, or leaves no shrinking copy as it is removed; a
 *      result arriving above the active one moves the activity to another result; its glass is
 *      not the thick tier: the page's text shows more than 16 levels through, or the white cards
 *      beneath show brighter than through Yuki Desktop's old palette (a 32pt blur under white at
 *      0.5, a dark blue at 0.74 dark);
 *   9. a lone toolbar button is not the Mac's (measured: scripts/native-ab): not square (36 by
 *      36), its capsule not 38 across, or the capsule's map is cut into slices rather than drawn
 *      whole at the display's pixels;
 *  10. the first sheet of glass opened (iOS's; the Mac's is none) paints its maps for more than
 *      30ms, or the second for more than 2;
 *  11. a borderless button is glass: on the page, on a card, or in a message's actions that turn
 *      to frost on hover, it has a backdrop filter or `data-glass`, before or after the hover, or
 *      any glass lies within other glass;
 *  12. a text area's or a text field's frame does not take `data-*` and a ref (`frame`);
 *  13. a SettingsGroup in `danger` has no edge in the destructive colour, or a calm one has;
 *  14. arrow keys move along a sidebar's rows without choosing them: ArrowDown does not make the
 *      next row the current one (its onClick), End and Home the last and first, or a floating
 *      sidebar closes as they do.
 * Then, from Yuki Desktop's E2E on 6398b98:
 *  15. a modal palette removed by its host leaves the focus on the page's body, not on the button
 *      that opened it (given back while the dialog was still modal, the button inert);
 *  16. Enter in a palette's field chooses its result but is not taken (not `defaultPrevented`), so
 *      the same key goes on to whatever takes the focus next;
 *  17. with more results than fit, the palette's search bar is pressed below its 52pt;
 *  18. Enter while text is being composed chooses a result where the composition shows only as
 *      keyCode 229 (Chromium's, with some input methods, `isComposing` false);
 *  19. a Splitter removed while dragged goes on resizing: moving the pointer after it has gone
 *      still calls onChange, or the page stays marked as dragging (`data-control-drag`);
 *  20. a Button given `aria-busy` by its host loses it;
 *  21. round buttons of one size and material each build a filter and maps of their own: twelve
 *      of them carry more than one filter, a theme's change parts them, or removing some takes the
 *      others' filter away.
 * Then, from Yuki Desktop's E2E on 0.2.2 (a long conversation slower to type in, its search slower
 * to open):
 *  22. a keystroke in a glass text area a host keeps its text in, or a modal dialog opening,
 *      restyles the host's page whole: with a host's rule that has a `:has()` on its body (Yuki
 *      Desktop's `body:has(dialog:modal)`), 3000 more elements on the page add more than 100 to
 *      the elements a keystroke or an opening restyles. (Chromium keeps one invalidation set for
 *      every `:has()` on the page; a rule's `:has(…) > *` makes it the whole subtree of every
 *      element anchoring one.)
 * The numbers read are written as the test's output (desktop.json).
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('desktop.json'), JSON.stringify(evidence, null, 2) + '\n')
})
const log = (page: Page) => page.getByTestId('log')
const box = async (locator: Locator) => (await locator.boundingBox())!
const themes = ['light', 'dark'] as const

// A colour's alpha as the page draws it, 0–1.
const alphaOf = (locator: Locator, property = 'backgroundColor') =>
  locator.evaluate((element, property) => {
    const sample = new OffscreenCanvas(1, 1).getContext('2d')!
    sample.fillStyle = getComputedStyle(element)[property as 'backgroundColor']
    sample.fillRect(0, 0, 1, 1)
    return sample.getImageData(0, 0, 1, 1).data[3]! / 255
  }, property)
const colourOf = (page: Page, css: string) =>
  page.evaluate((css) => {
    const element = document.createElement('i')
    element.style.color = css
    document.body.append(element)
    const colour = getComputedStyle(element).color
    element.remove()
    return colour
  }, css)

/*
 * How far what `css` hides on the page shows through the box `clip`: the most any channel of a
 * pixel within it (within its corners of `radius`) changes as it is hidden.
 */
async function through(
  page: Page,
  clip: { x: number; y: number; width: number; height: number },
  css: string,
  radius = 0,
) {
  const before = await page.screenshot({ clip })
  const style = await page.addStyleTag({ content: css })
  await page.waitForTimeout(150)
  const after = await page.screenshot({ clip })
  await style.evaluate((node) => (node as Element).remove())
  await page.waitForTimeout(150)
  return page.evaluate(
    async (shots) => {
      const [one, two, clip, radius] = shots
      const pixels = async (data: string) => {
        const image = new Image()
        image.src = `data:image/png;base64,${data}`
        await image.decode()
        const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
        context.drawImage(image, 0, 0)
        return context.getImageData(0, 0, image.width, image.height).data
      }
      const [a, b] = await Promise.all([one, two].map(pixels))
      const [width, height] = [clip.width, clip.height]
      let most = 0
      for (let k = 0; k < a!.length; k += 4) {
        // Outside the rounded corners lies the page itself.
        const x = (k / 4) % width,
          y = Math.floor(k / 4 / width),
          qx = Math.max(0, Math.abs(x + 0.5 - width / 2) - width / 2 + radius),
          qy = Math.max(0, Math.abs(y + 0.5 - height / 2) - height / 2 + radius)
        if (Math.hypot(qx, qy) > radius) continue
        for (const channel of [0, 1, 2])
          most = Math.max(most, Math.abs(a![k + channel]! - b![k + channel]!))
      }
      return most
    },
    [before.toString('base64'), after.toString('base64'), clip, radius] as const,
  )
}
const inset = (rect: { x: number; y: number; width: number; height: number }, by: number) => ({
  x: rect.x + by,
  y: rect.y + by,
  width: rect.width - 2 * by,
  height: rect.height - 2 * by,
})
const hideText = '.busy p { color: transparent !important }'
const hideCards = '.busy .busy-card { background: transparent !important }'

// The largest blur among an element's shadows (px).
const shadowBlur = (locator: Locator) =>
  locator.evaluate((element) =>
    Math.max(
      0,
      ...[
        ...getComputedStyle(element).boxShadow.matchAll(/(-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px/g),
      ].map((match) => Number(match[3])),
    ),
  )

test('1–3. a menu of characters: avatars, a check in its gutter, rows as roomy as the Mac’s', async ({
  page,
}) => {
  await open(page, 'rolemenu')
  await page.getByRole('button', { name: 'Characters' }).click()
  const menu = page.getByRole('menu', { name: 'Characters' })
  await expect(menu).toBeVisible()
  await page.waitForTimeout(800)
  const first = menu.getByRole('menuitemradio', { name: /初始角色/ }),
    alma = menu.getByRole('menuitemradio', { name: /Alma/ }),
    add = menu.getByRole('menuitem', { name: 'Connect another Yuki' })
  const layout = await first.evaluate((item) => {
    const of = (node: Element) => node.getBoundingClientRect()
    const text = (data: string) => {
      const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) if (walker.currentNode.textContent === data) break
      const range = document.createRange()
      range.selectNodeContents(walker.currentNode)
      return range.getBoundingClientRect()
    }
    const row = of(item),
      avatar = of(item.querySelector('.avatar')!),
      check = of(item.querySelector('svg')!),
      title = text('初始角色'),
      detail = text('3 項工作等你回覆')
    return {
      avatarWidth: avatar.width,
      checkFromStart: check.left - row.left,
      checkBeforeAvatar: avatar.left - check.right,
      checkOffCentre: check.top + check.height / 2 - (row.top + row.height / 2),
      textAfterAvatar: title.left - avatar.right,
      detailOffTitle: detail.left - title.left,
    }
  })
  evidence.menuLayout = layout
  // 1
  expect(layout.avatarWidth).toBeCloseTo(32, 0)
  expect(layout.checkFromStart).toBeLessThanOrEqual(12)
  expect(layout.checkBeforeAvatar).toBeGreaterThanOrEqual(2)
  expect(Math.abs(layout.checkOffCentre)).toBeLessThanOrEqual(1)
  expect(layout.textAfterAvatar).toBeGreaterThanOrEqual(7)
  expect(layout.textAfterAvatar).toBeLessThanOrEqual(10)
  expect(Math.abs(layout.detailOffTitle)).toBeLessThanOrEqual(0.5)
  // 2: opened by a click, nothing is filled; then the keys, then the pointer, fill what they reach.
  const accent = await colourOf(page, 'var(--accent)')
  const fill = (item: Locator) =>
    item.evaluate((element) => getComputedStyle(element).backgroundColor)
  await expect(first).toBeFocused()
  const opened = { checked: await fill(first), alpha: await alphaOf(first) }
  await page.keyboard.press('ArrowDown')
  const keyed = await fill(alma)
  const reach = await box(add)
  await page.mouse.move(reach.x + 40, reach.y + reach.height / 2)
  await page.mouse.move(reach.x + 50, reach.y + reach.height / 2)
  const pointed = { add: await fill(add), alma: await fill(alma) }
  evidence.menuFill = { accent, opened, keyed, pointed }
  expect(opened.alpha).toBe(0)
  expect(keyed).toBe(accent)
  expect(pointed.add).toBe(accent)
  expect(pointed.alma).not.toBe(accent)
  // 3
  const rows = {
    padding: await menu.evaluate((element) => getComputedStyle(element).paddingTop),
    avatar: (await box(first)).height,
    line: (await box(add)).height,
  }
  evidence.menuRows = rows
  expect(rows.padding).toBe('5px')
  expect(rows.avatar).toBeCloseTo(40, 0)
  expect(rows.line).toBeCloseTo(24, 0)
  await page.screenshot({ path: test.info().outputPath('menu.png') })
})

test('4. a menu taller than the window scrolls within it', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 420 })
  await open(page, 'rolemenu', { extra: 'many=60' })
  await page.getByRole('button', { name: 'Characters' }).click()
  const menu = page.getByRole('menu', { name: 'Characters' })
  await expect(menu).toBeVisible()
  await page.waitForTimeout(800)
  const read = await menu.evaluate((element) => ({
    bottom: element.getBoundingClientRect().bottom,
    scroll: element.scrollHeight - element.clientHeight,
    overflow: getComputedStyle(element).overflowY,
  }))
  evidence.longMenu = read
  expect(read.bottom).toBeLessThanOrEqual(420)
  expect(read.scroll).toBeGreaterThan(0)
  await page.keyboard.press('End')
  const last = menu.getByRole('menuitem', { name: 'Item 60' })
  await expect(last).toBeFocused()
  const [item, frame] = [await box(last), await box(menu)]
  expect(item.y + item.height).toBeLessThanOrEqual(frame.y + frame.height + 0.5)
})

for (const theme of themes)
  test(`5. a sheet on the Mac is the window's opaque face (${theme})`, async ({ page }) => {
    await open(page, 'cancel', { theme })
    const sheet = page.getByRole('dialog', { name: 'Cancel this work?' })
    await expect(sheet).toBeVisible()
    await page.waitForTimeout(900)
    const shape = await sheet.evaluate((element) => {
      const style = getComputedStyle(element),
        rect = element.getBoundingClientRect()
      return {
        glass: element.hasAttribute('data-glass'),
        radius: parseFloat(style.borderTopLeftRadius),
        dx: rect.left + rect.width / 2 - innerWidth / 2,
        dy: rect.top + rect.height / 2 - innerHeight / 2,
        backdrop: style.backdropFilter,
      }
    })
    // A focus ring's edge is drawn a level apart from one paint to the next, page or no page.
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    const seen = await through(page, inset(await box(sheet), 4), hideText, 12)
    const shadow = await shadowBlur(sheet)
    evidence[`sheet-${theme}`] = { ...shape, through: seen, shadow }
    await page.screenshot({ path: test.info().outputPath(`sheet-${theme}.png`) })
    expect(seen).toBe(0)
    expect(shape).toMatchObject({ glass: false, backdrop: 'none', radius: 16 })
    expect(Math.abs(shape.dx)).toBeLessThanOrEqual(1)
    expect(Math.abs(shape.dy)).toBeLessThanOrEqual(1)
    expect(shadow).toBe(0)
  })

for (const theme of themes)
  test(`6. transparency off fills every pane (${theme})`, async ({ page }) => {
    const opaque = () => page.evaluate(() => (document.documentElement.dataset.opaque = 'true'))
    const solid = async (name: string, pane: Locator) => {
      await expect(pane).toBeVisible()
      await opaque()
      await expect(pane).not.toHaveAttribute('data-refracting', 'true')
      const read = {
        backdrop: await pane.evaluate((element) => getComputedStyle(element).backdropFilter),
        alpha: await alphaOf(pane),
      }
      evidence[`opaque-${name}-${theme}`] = read
      expect(read, name).toEqual({ backdrop: 'none', alpha: 1 })
    }
    await open(page, 'cancel', { theme, platform: 'ios' })
    const sheet = page.getByRole('dialog')
    await expect(sheet).toHaveAttribute('data-refracting', 'true')
    await page.waitForTimeout(900)
    await solid('sheet', sheet)
    // A focus ring's edge is drawn a level apart from one paint to the next, page or no page.
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    // Within its corner (43, iOS's sheet's) less the inset.
    const seen = await through(page, inset(await box(sheet), 4), hideText, 39)
    evidence[`opaque-sheet-through-${theme}`] = seen
    expect(seen).toBe(0)
    await open(page, 'search', { theme })
    await solid('palette', page.getByRole('dialog'))
    await open(page, 'rolemenu', { theme })
    await page.getByRole('button', { name: 'Characters' }).click()
    await solid('menu', page.getByRole('menu'))
    await open(page, 'shell', { theme, extra: 'overlay=1' })
    await solid('sidebar', page.getByTestId('sidebar'))
    await open(page, 'cards', { theme })
    await solid('card', page.locator('.meniscus-glass-card').first())
    await open(page, 'look', { theme })
    await solid('composer', page.locator('.look-composer'))
    const secondary = page.getByRole('button', { name: 'Cancel', exact: true })
    const button = {
      alpha: await alphaOf(secondary),
      edge: await secondary.evaluate((element) => getComputedStyle(element).boxShadow),
    }
    evidence[`opaque-button-${theme}`] = button
    expect(button.alpha).toBeGreaterThan(0)
    expect(button.edge).not.toBe('none')
  })

for (const theme of themes)
  test(`7. a floating sidebar hides the page beneath it (${theme})`, async ({ page }) => {
    await open(page, 'shell', { theme, extra: 'overlay=1&busy=1' })
    const sidebar = page.getByTestId('sidebar')
    await expect(sidebar).toHaveAttribute('data-refracting', 'true')
    await page.waitForTimeout(900)
    const backdrop = await sidebar.evaluate((element) => getComputedStyle(element).backdropFilter)
    const seen = await through(page, inset(await box(sidebar), 4), hideText, 14)
    evidence[`floating-${theme}`] = { backdrop, through: seen }
    await page.screenshot({ path: test.info().outputPath(`floating-${theme}.png`) })
    expect(backdrop).toMatch(/^blur\(32px\)/)
    expect(seen).toBeLessThanOrEqual(16)
  })

for (const system of ['win32', 'linux'])
  test(`7. a sidebar on ${system} lies flush, or floats opaque`, async ({ page }) => {
    await open(page, 'shell')
    const sidebar = page.getByTestId('sidebar')
    await expect(sidebar).toHaveAttribute('data-refracting', 'true')
    const flush = await sidebar.evaluate((element, system) => {
      document.documentElement.dataset.platform = system
      const style = getComputedStyle(element)
      return { backdrop: style.backdropFilter, hairline: parseFloat(style.borderInlineEndWidth) }
    }, system)
    await open(page, 'shell', { extra: 'overlay=1' })
    await expect(sidebar).toHaveAttribute('data-refracting', 'true')
    await page.evaluate((system) => (document.documentElement.dataset.platform = system), system)
    const floating = {
      backdrop: await sidebar.evaluate((element) => getComputedStyle(element).backdropFilter),
      alpha: await alphaOf(sidebar),
      shadow: await shadowBlur(sidebar),
    }
    evidence[`sidebar-${system}`] = { flush, floating }
    expect(flush.backdrop).toBe('none')
    expect(flush.hairline).toBeGreaterThan(0)
    expect(floating.backdrop).toBe('none')
    expect(floating.alpha).toBe(1)
    expect(floating.shadow).toBeGreaterThanOrEqual(40)
  })

test('8. a palette: the Return key on its active result, kept by id, swelling in and out', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // Every animation's target and first frame, as it starts.
  await page.addInitScript(() => {
    const seen: { glass?: string; withdrawing: boolean; first?: string }[] = []
    Object.assign(window, { animated: seen })
    const animate = Element.prototype.animate
    Element.prototype.animate = function (this: Element, frames, options) {
      if (Array.isArray(frames) && this instanceof HTMLElement)
        seen.push({
          glass: this.dataset.glass,
          withdrawing: this.dataset.withdrawing !== undefined,
          first: frames[0]?.transform as string | undefined,
        })
      return animate.call(this, frames, options)
    }
  })
  await open(page, 'search')
  const palette = page.getByRole('dialog', { name: 'Search' })
  await expect(palette).toHaveAttribute('data-refracting', 'true')
  const active = palette.locator('[role="option"][aria-selected="true"]')
  const hints = () =>
    palette
      .locator('[role="option"]')
      .evaluateAll((options) =>
        options.map((option) => [
          option.getAttribute('aria-selected'),
          option.textContent!.includes('↩'),
        ]),
      )
  const opening = await page.evaluate(
    () => (window as unknown as { animated: { glass?: string; first?: string }[] }).animated,
  )
  const swelled = opening.find((animation) => animation.glass === 'palette')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  const chosen = await active.getAttribute('data-id')
  const shown = await hints()
  await page.evaluate(() => (window as unknown as { prepend(): void }).prepend())
  await expect(palette.getByRole('option', { name: /Arrived 1/ })).toBeVisible()
  const kept = await active.getAttribute('data-id')
  evidence.palette = { swelled, chosen, kept, hints: shown }
  expect(swelled?.first).toMatch(/scale\(0\.9\d*, 0\.9\d*\)/)
  expect(shown.filter(([selected, hint]) => hint !== (selected === 'true'))).toEqual([])
  expect(shown.filter(([, hint]) => hint)).toHaveLength(1)
  expect(kept).toBe(chosen)
  await page.keyboard.press('Escape')
  await expect(palette).toHaveCount(0)
  const closing = await page.evaluate(
    () => (window as unknown as { animated: { withdrawing: boolean }[] }).animated,
  )
  expect(closing.filter((animation) => animation.withdrawing).length).toBeGreaterThan(0)
})

for (const theme of themes)
  test(`8. a palette is the thick tier over a page of text and cards (${theme})`, async ({
    page,
  }) => {
    await open(page, 'search', { theme })
    const palette = page.getByRole('dialog', { name: 'Search' })
    await expect(palette).toHaveAttribute('data-refracting', 'true')
    await page.waitForTimeout(900)
    const list = inset(await box(palette.getByRole('listbox')), 8)
    const read = {
      backdrop: await palette.evaluate((element) => getComputedStyle(element).backdropFilter),
      text: await through(page, list, hideText),
      cards: await through(page, list, hideCards),
    }
    await page.screenshot({ path: test.info().outputPath(`palette-${theme}.png`) })
    // Yuki Desktop's old palette over the same page, where the palette lay.
    await page.keyboard.press('Escape')
    await expect(palette).toHaveCount(0)
    await page.evaluate(
      ([list, theme]) => {
        const old = document.createElement('div')
        old.className = 'old-palette'
        old.dataset.glass = ''
        Object.assign(old.style, {
          position: 'fixed',
          left: `${list.x - 8}px`,
          top: `${list.y - 8}px`,
          width: `${list.width + 16}px`,
          height: `${list.height + 16}px`,
          background: theme === 'dark' ? 'rgb(30 32 50 / 0.74)' : 'rgb(255 255 255 / 0.5)',
          backdropFilter: 'blur(32px) var(--glass-native)',
          zIndex: '5',
        })
        document.body.append(old)
      },
      [list, theme] as const,
    )
    await page.waitForTimeout(300)
    const old = await through(page, list, hideCards)
    evidence[`palette-${theme}`] = { ...read, old }
    expect(read.backdrop).toMatch(/^blur\(32px\)/)
    expect(read.text).toBeLessThanOrEqual(16)
    expect(read.cards).toBeLessThanOrEqual(old + 2)
  })

test.describe('at 2x', () => {
  test.use({ deviceScaleFactor: 2 })

  test('9. a lone toolbar button is square, its capsule mapped whole at the display’s pixels', async ({
    page,
  }) => {
    await open(page, 'borderless')
    const capsule = page.locator('.lone'),
      button = capsule.getByRole('button', { name: 'Sidebar' })
    await expect(capsule).toHaveAttribute('data-refracting', 'true')
    const read = await capsule.evaluate(async (element) => {
      const id = getComputedStyle(element).backdropFilter.match(/#([^")]+)/)![1]!
      const images = [...document.getElementById(id)!.querySelectorAll('feImage')]
      const image = new Image()
      image.src = images[0]!.getAttribute('href')!
      await image.decode()
      return {
        pieces: images.length,
        mapWidth: image.width,
        expected: Math.round((element as HTMLElement).offsetWidth * devicePixelRatio),
        width: element.getBoundingClientRect().width,
      }
    })
    const own = await box(button)
    evidence.lone = { ...read, button: own }
    expect(own.width).toBeCloseTo(36, 0)
    expect(own.height).toBeCloseTo(36, 0)
    expect(read.width).toBeCloseTo(38, 0)
    expect(read.mapWidth).toBeGreaterThanOrEqual(read.expected - 1)
  })

  test('10. the first sheet opened paints its maps within 30ms, the second within 2', async ({
    page,
  }) => {
    // Time spent making glass maps (Yuki Desktop's measure): for every canvas, from its first
    // context to its last write.
    await page.addInitScript(() => {
      const started = new WeakMap<HTMLCanvasElement, number>(),
        spent = new Map<HTMLCanvasElement, number>()
      Object.assign(window, {
        maps: () => [...spent.values()].reduce((sum, value) => sum + value, 0),
        resetMaps: () => spent.clear(),
      })
      const getContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        ...args: Parameters<typeof getContext>
      ) {
        if (!started.has(this)) started.set(this, performance.now())
        return getContext.apply(this, args)
      } as typeof getContext
      const written = (canvas: HTMLCanvasElement) =>
        spent.set(canvas, performance.now() - (started.get(canvas) ?? performance.now()))
      const put = CanvasRenderingContext2D.prototype.putImageData
      CanvasRenderingContext2D.prototype.putImageData = function (
        this: CanvasRenderingContext2D,
        ...args: Parameters<typeof put>
      ) {
        put.apply(this, args)
        written(this.canvas)
      } as typeof put
      const url = HTMLCanvasElement.prototype.toDataURL
      HTMLCanvasElement.prototype.toDataURL = function (
        this: HTMLCanvasElement,
        ...args: Parameters<typeof url>
      ) {
        const result = url.apply(this, args)
        written(this)
        return result
      }
    })
    const maps = () => page.evaluate(() => (window as unknown as { maps(): number }).maps())
    const reset = () =>
      page.evaluate(() => (window as unknown as { resetMaps(): void }).resetMaps())
    await open(page, 'cancel', { platform: 'ios', extra: 'closed=1' })
    await page.waitForTimeout(1000)
    const opener = page.getByRole('button', { name: 'Cancel work' })
    const once = async () => {
      await reset()
      await opener.click()
      await expect(page.getByRole('dialog')).toHaveAttribute('data-refracting', 'true')
      await page.waitForTimeout(800)
      const spent = await maps()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).toHaveCount(0)
      await page.waitForTimeout(600)
      return spent
    }
    const first = await once(),
      again = await once()
    evidence.sheetMaps = { first, again }
    expect(first).toBeLessThanOrEqual(30)
    expect(again).toBeLessThanOrEqual(2)
  })
})

test('11. a borderless button is never glass, on a page, on a card or on frost', async ({
  page,
}) => {
  await open(page, 'borderless')
  await page.waitForTimeout(600)
  const borderless = page.locator('[data-variant="borderless"]')
  const read = () =>
    borderless.evaluateAll((buttons) =>
      buttons.map((button) => ({
        glass: button.getAttribute('data-glass'),
        backdrop: getComputedStyle(button).backdropFilter,
      })),
    )
  // What filters its backdrop inside something else that does.
  const stacked = () =>
    page.evaluate(() => {
      const filtering = (element: Element) => getComputedStyle(element).backdropFilter !== 'none'
      return [...document.querySelectorAll('*')]
        .filter((element) => {
          if (!filtering(element)) return false
          for (let parent = element.parentElement; parent; parent = parent.parentElement)
            if (filtering(parent)) return true
          return false
        })
        .map((element) => element.getAttribute('aria-label') ?? element.className)
    })
  const rest = await read()
  await page.getByTestId('message-1').hover()
  await expect
    .poll(() =>
      page.getByTestId('actions-1').evaluate((element) => getComputedStyle(element).backdropFilter),
    )
    .toMatch(/^blur/)
  const hovered = { buttons: await read(), stacked: await stacked() }
  evidence.borderless = { rest, hovered }
  expect(rest).toHaveLength(6)
  for (const button of [...rest, ...hovered.buttons])
    expect(button).toEqual({ glass: null, backdrop: 'none' })
  expect(hovered.stacked).toEqual([])
})

test('12–13. a field’s frame takes data-* and a ref; a group of settings in danger', async ({
  page,
}) => {
  await open(page, 'frame')
  for (const name of ['area-frame', 'field-frame']) {
    const frame = page.getByTestId(name)
    await expect(frame).toHaveCount(1)
    const read = await frame.evaluate((element) => ({
      tag: element.tagName,
      ref: element.getAttribute('data-ref'),
      control: element.querySelector('input, textarea')?.tagName,
    }))
    evidence[name] = read
    expect(read.tag).toBe('LABEL')
    expect(read.ref).toBe(name)
  }
  const edge = (name: string) =>
    page
      .getByTestId(name)
      .locator('.meniscus-glass-settings-rows')
      .evaluate((element) => getComputedStyle(element).boxShadow)
  const tone = await colourOf(page, 'color-mix(in srgb, var(--destructive) 35%, transparent)')
  const edges = { danger: await edge('danger'), calm: await edge('calm'), tone }
  evidence.danger = edges
  expect(edges.danger).toContain(tone)
  expect(edges.calm).not.toContain(tone)
})

test('14. arrow keys choose a sidebar’s rows, and a floating one stays open', async ({ page }) => {
  await open(page, 'shell')
  const sidebar = page.getByTestId('sidebar')
  const current = () => sidebar.locator('[aria-current="page"]').textContent()
  await sidebar.getByRole('button', { name: 'Home' }).click()
  await page.keyboard.press('ArrowDown')
  const down = { current: await current(), log: await log(page).textContent() }
  await page.keyboard.press('End')
  const end = await current()
  await page.keyboard.press('Home')
  const home = await current()
  await open(page, 'shell', { extra: 'overlay=1' })
  await sidebar.getByRole('button', { name: 'Home' }).focus()
  await page.keyboard.press('ArrowDown')
  const floating = { current: await current(), open: await sidebar.getAttribute('data-open') }
  evidence.sidebarKeys = { down, end, home, floating }
  expect(down).toEqual({ current: 'Documents', log: 'place:documents' })
  expect(end).toBe('Photos')
  expect(home).toBe('Home')
  expect(floating).toEqual({ current: 'Documents', open: 'true' })
})

test('15–18. a palette gives the focus back, takes its Enter, keeps its bar and waits for IME', async ({
  page,
}) => {
  await page.setViewportSize({ width: 900, height: 420 })
  await open(page, 'search', { extra: 'closed=1&many=80' })
  const opener = page.getByRole('button', { name: 'Search' })
  await opener.click()
  const palette = page.getByRole('dialog', { name: 'Search' })
  await expect(palette).toHaveAttribute('data-refracting', 'true')
  const field = palette.getByRole('combobox')
  await expect(field).toBeFocused()
  // 17
  const bar = await palette
    .locator('.meniscus-glass-palette-search')
    .evaluate((element) => (element as HTMLElement).offsetHeight)
  // 18: an Enter of an input method's, keyCode 229, isComposing false.
  await field.evaluate((input) =>
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true, cancelable: true }),
    ),
  )
  const composing = await log(page).textContent()
  // 16: Enter chooses, and is taken.
  await page.evaluate(() =>
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Enter')
        (window as unknown as { taken: boolean }).taken = event.defaultPrevented
    }),
  )
  await page.keyboard.press('Enter')
  const chosen = {
    log: await log(page).textContent(),
    taken: await page.evaluate(() => (window as unknown as { taken: boolean }).taken),
  }
  // 15
  await page.keyboard.press('Escape')
  await expect(palette).toHaveCount(0)
  const focus = await page.evaluate(() => document.activeElement?.textContent)
  evidence.paletteKeys = { bar, composing, chosen, focus }
  expect(bar).toBeCloseTo(52, 0)
  expect(composing).toBe('')
  expect(chosen).toEqual({ log: 'run:message-0', taken: true })
  expect(focus).toBe('Search')
})

test('19. a splitter removed mid-drag stops resizing', async ({ page }) => {
  await open(page, 'shell')
  const splitter = page.getByTestId('splitter')
  const grip = await box(splitter)
  await page.mouse.move(grip.x + grip.width / 2, grip.y + 100)
  await page.mouse.down()
  await page.mouse.move(grip.x + grip.width / 2 + 20, grip.y + 100, { steps: 4 })
  const before = await log(page).textContent()
  await page.evaluate(() => (window as unknown as { closeSidebar(): void }).closeSidebar())
  await expect(splitter).toHaveCount(0)
  await page.mouse.move(grip.x + grip.width / 2 + 60, grip.y + 100, { steps: 4 })
  const after = {
    log: await log(page).textContent(),
    dragging: await page.evaluate(() => document.documentElement.hasAttribute('data-control-drag')),
  }
  await page.mouse.up()
  evidence.splitterGone = { before, after }
  expect(before).toBe('width:260')
  expect(after).toEqual({ log: 'width:260', dragging: false })
})

test('20. a button keeps the aria-busy its host gives it', async ({ page }) => {
  await open(page, 'frame')
  await expect(page.getByRole('button', { name: 'Busy by its host' })).toHaveAttribute(
    'aria-busy',
    'true',
  )
})

test('21. glass of one size and material shares one filter and its maps', async ({ page }) => {
  await open(page, 'plains')
  const buttons = page.locator('[data-kind="round"]')
  await expect(buttons.first()).toHaveAttribute('data-refracting', 'true')
  await expect(buttons.last()).toHaveAttribute('data-refracting', 'true')
  const filters = () =>
    buttons.evaluateAll((all) => ({
      used: new Set(
        all.map((button) => (button as HTMLElement).style.getPropertyValue('--refract')),
      ).size,
      buttons: all.length,
      onPage: [...document.querySelectorAll('filter')].filter((filter) =>
        /^meniscus-glass-\d+$/.test(filter.id),
      ).length,
    }))
  const twelve = await filters()
  await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'))
  await expect.poll(async () => (await filters()).used).toBe(1)
  const dark = await filters()
  await page.evaluate(() => (window as unknown as { setCount(n: number): void }).setCount(3))
  await expect(buttons).toHaveCount(3)
  await page.waitForTimeout(300)
  const three = await filters()
  const kept = await buttons.evaluateAll((all) =>
    all.map((button) => {
      const id = (button as HTMLElement).style
        .getPropertyValue('--refract')
        .match(/#([^)]+)\)/)![1]!
      return !!document.getElementById(id)
    }),
  )
  evidence.shared = { twelve, dark, three, kept }
  expect(twelve).toEqual({ used: 1, buttons: 12, onPage: 1 })
  expect(dark).toEqual({ used: 1, buttons: 12, onPage: 1 })
  expect(three.used).toBe(1)
  expect(kept).toEqual([true, true, true])
})

test('22. a keystroke or a modal dialog restyles what changed, not a host’s whole page', async ({
  page,
  browser,
}) => {
  await open(page, 'look')
  // A host's rule anchored on its body (and something it hides), and its text area's text kept
  // in its state: React sets the text area's default value, its text, as its value changes.
  await page.addStyleTag({ content: 'body:has(dialog:modal) .host-aside { visibility: hidden }' })
  await page.evaluate(() => {
    const aside = document.createElement('aside')
    aside.className = 'host-aside'
    document.body.append(aside)
  })
  const prompt = page.getByRole('textbox', { name: 'Prompt' })
  await prompt.evaluate((area: HTMLTextAreaElement) =>
    area.addEventListener('input', () => (area.defaultValue = area.value)),
  )
  // The elements restyled while `run` runs, summed over the style updates of a Chromium trace.
  const restyled = async (run: () => Promise<unknown>) => {
    await browser.startTracing(page, { categories: ['devtools.timeline'] })
    await run()
    const { traceEvents } = JSON.parse((await browser.stopTracing()).toString()) as {
      traceEvents: { name: string; args?: { elementCount?: number } }[]
    }
    return traceEvents
      .filter((event) => event.name === 'UpdateLayoutTree')
      .reduce((sum, event) => sum + (event.args?.elementCount ?? 0), 0)
  }
  const measure = async () => {
    await prompt.click()
    await page.waitForTimeout(300)
    const keystroke = await restyled(async () => {
      await prompt.pressSequentially('a', { delay: 30 })
      await page.waitForTimeout(100)
    })
    const modal = await restyled(() =>
      page.evaluate(async () => {
        const dialog = document.createElement('dialog')
        dialog.textContent = 'A sheet'
        document.body.append(dialog)
        dialog.showModal()
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
        dialog.close()
        dialog.remove()
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      }),
    )
    return { keystroke, modal }
  }
  const alone = await measure()
  await page.evaluate(() => {
    const aside = document.createElement('div')
    for (let k = 0; k < 3000; k++) aside.append(document.createElement('p'))
    document.body.append(aside)
  })
  await page.waitForTimeout(300)
  const among = await measure()
  evidence.restyled = { alone, among, added: 3000 }
  expect(among.keystroke - alone.keystroke, 'a keystroke').toBeLessThanOrEqual(100)
  expect(among.modal - alone.modal, 'a modal dialog').toBeLessThanOrEqual(100)
})
