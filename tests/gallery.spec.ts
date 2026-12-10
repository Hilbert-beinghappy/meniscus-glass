import { expect, test, type Locator, type Page } from '@playwright/test'
import { copyFile, writeFile } from 'node:fs/promises'

/*
 * The gallery (demo/gallery.html): an iPhone and a Mac side by side, each over a wallpaper the page
 * draws itself, every surface named by its role. Failure cases, written before the gallery:
 *   1. the two stages are not side by side within 1440×900 (the phone's screen 375×812 at the
 *      left, the desktop to its right, neither over the other), or a component on a stage is drawn
 *      for the other platform;
 *   2. a wallpaper, or anything else on the page, is a picture: an <img>, <picture> or <video>, or
 *      a background (or a pseudo-element's) loaded from a URL;
 *   3. `screen=` does not choose the phone's screen: lock (the lock screen, its notifications in a
 *      Notification Center list, its flashlight and camera buttons), home (apps, two folders, the
 *      page dots, the Dock), folder (an opened folder's dialog over its open scrim), cc (Control
 *      Center's module, round buttons and sliders over the open `scrim.controls`), app (a
 *      segmented control, a search field and a tab bar over the app's content); the screen picker
 *      does not switch it, or the address does not follow;
 *   4. `theme=` does not set both stages' theme, or the theme switch does not flip it: the root's
 *      theme, the address, and the glass itself (the Mac Dock's filter stays as it was);
 *   5. the Mac's desktop lacks its Dock, a context menu, Spotlight, a notification banner, Control
 *      Center's modules, or a window with a toolbar and a sidebar; a right click on the desktop
 *      does not open the context menu where it was clicked, or Escape does not close it;
 *   6. on some screen in some theme, glass lies within something that hides the page from it (an
 *      ancestor with a backdrop filter, a filter, opacity below 1, a mask or a clip path); or a
 *      piece shown with a material on its platform does not refract, other than a control's thumb
 *      or the lock sheet (glass only while held) and a button drawn on glass;
 *   7. pulled up, the lock sheet does not turn to its glass or follow the finger; let go past a
 *      third of its height, the phone does not go to the home screen;
 *   8. a screenshot of every screen in both themes is not written as the test's output; with
 *      IMAGES=1, docs/images/gallery-light.png and gallery-dark.png (both stages in each) are not
 *      written.
 * What is read is written as the test's output (gallery.json), with the screenshots.
 */
test.use({ viewport: { width: 1440, height: 900 } })
const screens = ['lock', 'home', 'folder', 'cc', 'app'] as const
const themes = ['light', 'dark'] as const
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('gallery.json'), JSON.stringify(evidence, null, 2) + '\n')
})

const visit = (page: Page, parameters: Record<string, string> = {}) =>
  page.goto(`/gallery.html?${new URLSearchParams(parameters)}`)
const phone = (page: Page) => page.getByRole('region', { name: 'iPhone' })
const desktop = (page: Page) => page.getByRole('region', { name: 'Mac' })
const address = (page: Page) => new URL(page.url()).searchParams
// What a glass's filter holds, ids aside.
const filterOf = (glass: Locator) =>
  glass.evaluate((element) => {
    const id = (element as HTMLElement).style.getPropertyValue('--refract').match(/#([^)]+)\)/)?.[1]
    return (id && document.getElementById(id)?.innerHTML.replace(/id="[^"]*"/g, '')) || ''
  })

test('1. two stages side by side, each drawn for its platform', async ({ page }) => {
  await visit(page)
  const [ios, mac] = [await phone(page).boundingBox(), await desktop(page).boundingBox()]
  evidence.stages = { ios, mac }
  expect([ios!.width, ios!.height]).toEqual([375, 812])
  expect(ios!.x + ios!.width).toBeLessThanOrEqual(mac!.x)
  for (const box of [ios!, mac!]) {
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(1440)
    expect(box.y + box.height).toBeLessThanOrEqual(900)
  }
  const drawnFor = (stage: Locator) =>
    stage.evaluate((element) => [
      ...new Set(
        [...element.querySelectorAll<HTMLElement>('[data-platform]')].map(
          (node) => node.dataset.platform,
        ),
      ),
    ])
  expect(await drawnFor(phone(page))).toEqual(['ios'])
  expect(await drawnFor(desktop(page))).toEqual(['macos'])
})

test('2. nothing on the page is a picture', async ({ page }) => {
  for (const screen of screens) {
    await visit(page, { screen })
    const pictures = await page.evaluate(() => {
      const found = [...document.querySelectorAll('img, picture, video')].map(
        (node) => node.tagName,
      )
      for (const element of document.querySelectorAll('*'))
        for (const pseudo of [null, '::before', '::after'])
          if (getComputedStyle(element, pseudo).backgroundImage.includes('url('))
            found.push(`${element.tagName}.${element.className}${pseudo ?? ''}`)
      return found
    })
    expect(pictures, screen).toEqual([])
  }
})

// What each screen shows on the phone.
const landmarks: Record<(typeof screens)[number], (stage: Locator) => Locator[]> = {
  lock: (stage) => [
    stage.getByRole('region', { name: 'Lock screen' }),
    stage.getByRole('list', { name: 'Notification Center' }).getByRole('article').first(),
    stage.getByRole('region', { name: 'Lock screen' }).getByRole('button', { name: 'Flashlight' }),
    stage.getByRole('region', { name: 'Lock screen' }).getByRole('button', { name: 'Camera' }),
  ],
  home: (stage) => [
    stage.getByRole('button', { name: 'Utilities' }),
    stage.getByRole('button', { name: 'Creativity' }),
    stage.getByRole('img', { name: /^Page 1 of/ }),
    stage.getByRole('toolbar', { name: 'Dock' }),
    stage.getByRole('button', { name: 'Weather' }),
  ],
  folder: (stage) => [
    stage.getByRole('dialog', { name: 'Utilities' }),
    stage.locator('[data-role="scrim.folder"][data-open="true"]'),
  ],
  cc: (stage) => [
    stage.locator('[data-role="scrim.controls"][data-open="true"]'),
    stage.locator('[data-role="module"]').first(),
    stage.getByRole('button', { name: 'Wi-Fi' }),
    stage.getByRole('slider', { name: 'Brightness' }),
    stage.getByRole('slider', { name: 'Volume' }),
  ],
  app: (stage) => [
    stage.getByRole('tablist', { name: 'Library view' }),
    stage.getByRole('searchbox', { name: 'Search the library' }),
    stage.getByRole('tablist', { name: 'Sections' }),
  ],
}

for (const screen of screens)
  test(`3. screen=${screen} chooses the phone's screen`, async ({ page }) => {
    await visit(page, { screen })
    for (const landmark of landmarks[screen](phone(page))) await expect(landmark).toBeVisible()
  })

test('3. the screen picker switches the screen and the address follows', async ({ page }) => {
  await visit(page)
  const picker = page.getByRole('radiogroup', { name: 'iPhone screen' })
  for (const [label, screen] of [
    ['Home', 'home'],
    ['Control Center', 'cc'],
    ['App', 'app'],
    ['Lock', 'lock'],
  ] as const) {
    await picker.getByRole('radio', { name: label }).click()
    await expect.poll(() => address(page).get('screen')).toBe(screen)
    for (const landmark of landmarks[screen](phone(page))) await expect(landmark).toBeVisible()
  }
})

test('4. the theme is set by the address and flipped by its switch', async ({ page }) => {
  const dock = desktop(page).getByRole('toolbar', { name: 'Dock' })
  await visit(page, { theme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(dock).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  const dark = await filterOf(dock)
  await page
    .getByRole('radiogroup', { name: 'Appearance' })
    .getByRole('radio', { name: 'Light' })
    .click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect.poll(() => address(page).get('theme')).toBe('light')
  await expect.poll(() => filterOf(dock)).not.toBe(dark)
})

test("5. the Mac's desktop and its context menu", async ({ page }) => {
  await visit(page)
  const mac = desktop(page)
  for (const piece of [
    mac.getByRole('toolbar', { name: 'Dock' }),
    mac.getByRole('menu', { name: 'Desktop' }),
    mac.getByRole('dialog', { name: 'Spotlight' }),
    mac.getByRole('article'),
    mac.locator('[data-role="module"]').first(),
    mac.getByRole('button', { name: 'Wi-Fi' }),
    mac.getByRole('region', { name: 'Photos' }).getByRole('toolbar'),
    mac.getByRole('region', { name: 'Photos' }).getByRole('navigation'),
  ])
    await expect(piece).toBeVisible()
  const box = (await mac.boundingBox())!
  const at = { x: box.x + box.width - 60, y: box.y + box.height - 160 }
  await page.mouse.click(at.x, at.y, { button: 'right' })
  const menu = mac.getByRole('menu', { name: 'Desktop' })
  await expect(menu).toBeVisible()
  // Where it rests once it has swelled in (emerge.ts): until its animation starts, which a slow
  // renderer can put off past any fixed wait, it is drawn at 0.94 of its size, 3% in.
  await menu.evaluate((element) =>
    Promise.all(element.getAnimations().map((animation) => animation.finished)).then(() => {}),
  )
  const placed = (await menu.boundingBox())!
  evidence.contextMenu = { at, placed }
  // At the pointer, or kept within the desktop.
  expect(Math.abs(Math.min(at.x, box.x + box.width - placed.width) - placed.x)).toBeLessThan(2)
  expect(Math.abs(Math.min(at.y, box.y + box.height - placed.height) - placed.y)).toBeLessThan(2)
  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
})

// Glass within what hides the page from it, and glass shown that does not refract.
const audit = (page: Page) =>
  page.evaluate(() => {
    const held = new Set(['thumb', 'thumb.switch', 'thumb.slider', 'lock.sheet'])
    const hidden: string[] = [],
      flat: string[] = []
    const name = (element: Element) =>
      `${element.tagName.toLowerCase()}[${element.getAttribute('data-role')}]${
        element.getAttribute('aria-label') ? ` ${element.getAttribute('aria-label')}` : ''
      }`
    for (const element of document.querySelectorAll<HTMLElement>('[data-glass]')) {
      const style = getComputedStyle(element)
      if (!element.offsetWidth || style.visibility === 'hidden') continue
      if (element.dataset.refracting === 'true') {
        for (let node = element.parentElement; node; node = node.parentElement) {
          const up = getComputedStyle(node)
          if (
            up.backdropFilter !== 'none' ||
            up.filter !== 'none' ||
            Number(up.opacity) < 1 ||
            up.maskImage !== 'none' ||
            up.clipPath !== 'none'
          )
            hidden.push(`${name(element)} in ${name(node)}`)
        }
      } else if (!held.has(element.dataset.role!) && !('onGlass' in element.dataset))
        flat.push(name(element))
    }
    return { hidden, flat, glass: document.querySelectorAll('[data-refracting="true"]').length }
  })

for (const theme of themes)
  test(`6, 8. every screen, ${theme}: glass sees the page, and its screenshot`, async ({
    page,
  }) => {
    for (const screen of screens) {
      await visit(page, { screen, theme })
      await expect.poll(async () => (await audit(page)).flat, { timeout: 8000 }).toEqual([])
      // Panes grown in, springs settled.
      await page.waitForTimeout(1200)
      const found = await audit(page)
      evidence[`${screen}/${theme}`] = found
      expect(found.hidden, `${screen} ${theme}`).toEqual([])
      expect(found.flat, `${screen} ${theme}`).toEqual([])
      const path = test.info().outputPath(`gallery-${screen}-${theme}.png`)
      await page.screenshot({ path })
      const readme = { light: 'home', dark: 'cc' }[theme]
      if (process.env.IMAGES && screen === readme)
        await copyFile(path, `docs/images/gallery-${theme}.png`)
    }
  })

test('7. the lock sheet pulled up turns to glass and unlocks', async ({ page }) => {
  await visit(page, { screen: 'lock' })
  const stage = phone(page),
    sheet = stage.getByRole('region', { name: 'Lock screen' }),
    glass = sheet.locator('> [data-role="lock.sheet"]')
  await expect(glass).not.toHaveAttribute('data-refracting')
  const box = (await stage.boundingBox())!
  const x = box.x + box.width / 2,
    y = box.y + box.height - 60
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 150, { steps: 10 })
  await expect(glass).toHaveAttribute('data-refracting', 'true')
  const pulled = (await sheet.boundingBox())!
  evidence.pulled = { from: box.y, to: pulled.y }
  expect(Math.abs(pulled.y - (box.y - 150))).toBeLessThan(2)
  await page.screenshot({ path: test.info().outputPath('gallery-lock-pulled.png') })
  await page.mouse.move(x, y - 400, { steps: 10 })
  await page.mouse.up()
  await expect.poll(() => address(page).get('screen'), { timeout: 5000 }).toBe('home')
  await expect(stage.getByRole('toolbar', { name: 'Dock' })).toBeVisible()
})
