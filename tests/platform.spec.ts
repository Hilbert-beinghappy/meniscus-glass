import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { roles, type Platform, type Role } from '../src/roles.js'
import { carried, expectRole, open, pixel } from './helpers.js'

/*
 * The platform switch (src/react/platform.ts) and glass by role (useGlass, Glass), on the
 * components page (demo/components.tsx). Failure cases, written before the code:
 *   1. without a provider the glass is not the Mac's: a role under no GlassPlatform carries any
 *      material other than its macOS one (the showcase, drawn so, is golden.spec's);
 *   2. a role is not its platform's: under GlassPlatform ios (or macos) a Glass of a role carries a
 *      filter, blur or outside other than a glass of `roles[role].ios` (or `.macos`) laid at the
 *      same size carries;
 *   3. a role a platform has no glass for is glass there: it is marked `data-glass`, has a
 *      `--refract` or any backdrop filter (the scrims and the lock sheet on macOS);
 *   4. a material given does not win: a Glass of role `card` given `ios.pill`, or a Material
 *      object, carries anything else on either platform;
 *   5. Glass is not the element asked for: `as="nav"` renders another element, or its ARIA role,
 *      id or label are lost, or its content is not inside it;
 *   6. a held thumb is not its platform's: on iOS a switch's or a segmented control's thumb, held,
 *      does not carry `thumb`'s material (ios.lens, in one pass: its colours do not part); on
 *      macOS it turns to glass at all (AppKit's stay as they are, measured: scripts/native-ab); a
 *      slider's does not carry `thumb.slider`'s; or a switch given a material carries anything
 *      else, or stays plain on macOS;
 *   7. a switch is not its platform's size (measured: scripts/native-ab): on iOS other than 63×28
 *      with a 37×24 thumb, on macOS other than 54×24 with a 32×20 one; or, on, its thumb does not
 *      travel to 2pt from the track's end;
 *   8. iOS's segmented selection at rest is not its chip (measured): light, its middle is not
 *      white over any backdrop; dark, not 0.29 of [237, 237, 247] over the track's 0.24 of
 *      [118, 118, 128] over the backdrop; or it is glass (`data-refracting`) at rest;
 *   9. a slider is not its platform's (measured: scripts/native-ab), or loses its motion: its
 *      thumb at rest is other than iOS's 37×24 capsule or the Mac's 20×16 one; grabbed 3pt off its
 *      middle, the value jumps, or the thumb is other than iOS's 59×38 capsule or the Mac's 29×24
 *      with a 10.5pt corner, or not swollen about its middle; held, the track moves or changes size,
 *      or its fill does not end at the thumb's middle; dragged quickly, the thumb does not stretch
 *      along the drag (wider and shorter than held); pulled 40pt past the right end, the value is
 *      not the maximum or the thumb does not follow a little way (its middle 1 to 12pt past where
 *      it rests at the end); let go, it does not spring back to rest at the end.
 * Each role's material and the numbers read are written as the test's output (platform.json).
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(test.info().outputPath('platform.json'), JSON.stringify(evidence, null, 2) + '\n')
})

const all = Object.keys(roles) as Role[]

test('1. without a provider every role takes its macOS material', async ({ page }) => {
  await open(page, 'roles')
  for (const role of ['card', 'control', 'menu', 'thumb', 'scrim.controls'] as const)
    await expectRole(page.getByTestId(role), role, 'macos', evidence)
})

for (const platform of ['ios', 'macos'] as const)
  test(`2–3. under GlassPlatform ${platform} every role is its ${platform} glass`, async ({
    page,
  }) => {
    for (const theme of ['light', 'dark'] as const) {
      await open(page, 'roles', { platform, theme })
      // Every glass has bent in on its spring.
      await page.waitForTimeout(1000)
      await page.screenshot({ path: test.info().outputPath(`roles-${platform}-${theme}.png`) })
      for (const role of all)
        await expectRole(
          page.getByTestId(role),
          role,
          platform,
          theme === 'light' ? evidence : undefined,
          0,
        )
    }
  })

test('4. a material given wins over the role', async ({ page }) => {
  for (const platform of ['ios', 'macos'] as const) {
    await open(page, 'override', { platform })
    const named = await carried(page.getByTestId('named'), 'ios.pill')
    expect(named.shown).toEqual(named.meant)
    // The object is the platter blurred 6: the platter's filter, its own blur.
    const object = await carried(page.getByTestId('object'), 'ios.platter')
    evidence[`override/${platform}`] = { named: named.shown.blur, object: object.shown.blur }
    expect(object.shown.filter).toBe(object.meant.filter)
    expect(object.shown.blur).toBe('6px')
  }
})

test('5. Glass is the element asked for', async ({ page }) => {
  await open(page, 'as', { platform: 'ios' })
  const nav = page.getByRole('navigation', { name: 'Places' })
  await expect(nav).toHaveText('Places')
  expect(await nav.evaluate((element) => [element.tagName, element.id])).toEqual(['NAV', 'places'])
  await expectRole(nav, 'sidebar', 'ios')
})

// Holds the control at (x, y) until its thumb refracts, and reads what the thumb carries; where
// the role names no glass, what the thumb holds once its press has risen in.
async function held(
  page: Page,
  x: number,
  y: number,
  thumb: string,
  platform: Platform,
  role: Role,
) {
  await page.mouse.move(x, y)
  await page.mouse.down()
  const glass = page.locator(thumb),
    material = roles[role][platform]
  if (!material) {
    await page.waitForTimeout(600)
    const plain = await glass.evaluate((element) => ({
      refracting: element.hasAttribute('data-refracting'),
      refract: (element as HTMLElement).style.getPropertyValue('--refract'),
    }))
    await page.mouse.up()
    return { plain }
  }
  const read = await carried(glass, material, { images: false })
  const passes = await glass.evaluate((element) => {
    const id = (element as HTMLElement).style.getPropertyValue('--refract').match(/#([^)]+)\)/)![1]!
    return document.getElementById(id)!.querySelectorAll('feDisplacementMap').length
  })
  await page.mouse.up()
  return { ...read, passes }
}

for (const platform of ['ios', 'macos'] as const)
  test(`6. held thumbs take the ${platform} thumb's material`, async ({ page }) => {
    await open(page, 'controls', { platform })
    const result: Record<string, unknown> = {}
    const toggle = (await page.getByRole('switch', { name: 'Switch', exact: true }).boundingBox())!
    const t = await held(
      page,
      toggle.x + 10,
      toggle.y + toggle.height / 2,
      '[aria-label="Switch"] [data-glass]',
      platform,
      'thumb',
    )
    await page.waitForTimeout(600)

    const selected = (await page.getByRole('tab', { name: 'One' }).boundingBox())!
    const s = await held(
      page,
      selected.x + selected.width / 2,
      selected.y + selected.height / 2,
      '[role="tablist"] [data-glass]',
      platform,
      'thumb',
    )
    await page.waitForTimeout(600)
    result.toggle = t
    result.segmented = s
    for (const [name, read] of [
      ['switch', t],
      ['segmented', s],
    ] as const) {
      expect('plain' in read, `${name}: plain while held`).toBe(platform === 'macos')
      if ('plain' in read) expect(read.plain, name).toEqual({ refracting: false, refract: '' })
      else {
        expect(read.shown.filter, name).toBe(read.meant.filter)
        expect(read.passes, name).toBe(1)
      }
    }

    const slider = page.getByRole('slider', { name: 'Level' }),
      knob = (await slider.locator('[data-glass]').boundingBox())!
    const l = await held(
      page,
      knob.x + knob.width / 2,
      knob.y + knob.height / 2,
      '[role="slider"] [data-glass]',
      platform,
      'thumb.slider',
    )
    if ('plain' in l) throw new Error('a held slider thumb is glass on either platform')
    expect(l.shown.filter, 'slider').toBe(l.meant.filter)
    result.slider = l.passes
    await page.waitForTimeout(600)

    // Given a material, the switch carries it: the other platform's thumb.
    const other = platform === 'ios' ? 'macos.lens' : 'ios.lens'
    const box = (await page.getByRole('switch', { name: 'Override switch' }).boundingBox())!
    await page.mouse.move(box.x + 10, box.y + box.height / 2)
    await page.mouse.down()
    const o = await carried(page.locator('[aria-label="Override switch"] [data-glass]'), other, {
      images: false,
    })
    await page.mouse.up()
    expect(o.shown.filter, 'override').toBe(o.meant.filter)
    evidence[`thumbs/${platform}`] = result
  })

for (const platform of ['ios', 'macos'] as const)
  test(`7. the switch is the ${platform} size and its thumb travels the track`, async ({
    page,
  }) => {
    await open(page, 'controls', { platform, extra: 'on=true' })
    const toggle = page.getByRole('switch', { name: 'Switch', exact: true })
    await expect(toggle).toHaveAttribute('aria-checked', 'true')
    await page.waitForTimeout(600)
    const box = (await toggle.boundingBox())!,
      thumb = (await toggle.locator('[data-glass]').boundingBox())!
    const read = {
      size: [box.width, box.height],
      thumb: [thumb.width, thumb.height],
      endGap: +(box.x + box.width - (thumb.x + thumb.width)).toFixed(2),
    }
    evidence[`switch/${platform}`] = read
    expect(read).toEqual(
      platform === 'ios'
        ? { size: [63, 28], thumb: [37, 24], endGap: 2 }
        : { size: [54, 24], thumb: [32, 20], endGap: 2 },
    )
  })

for (const theme of ['light', 'dark'] as const)
  test(`8. iOS's segmented selection at rest is its chip (${theme})`, async ({ page }) => {
    const read: Record<string, number[]> = {}
    for (const backdrop of ['grey=30', 'rgb=200,60,40']) {
      await open(page, 'controls', { platform: 'ios', theme, extra: backdrop })
      const chip = page.locator('[role="tablist"] [data-glass]')
      await page.waitForTimeout(600)
      await expect(chip).not.toHaveAttribute('data-refracting')
      const box = (await chip.boundingBox())!
      // Beside the label.
      read[backdrop] = await pixel(page, box.x + 5, box.y + box.height / 2)
    }
    evidence[`chip/${theme}`] = read
    const over = (top: number[], alpha: number, under: number[]) =>
      top.map((level, k) => level * alpha + under[k]! * (1 - alpha))
    for (const [backdrop, under] of [
      ['grey=30', [30, 30, 30]],
      ['rgb=200,60,40', [200, 60, 40]],
    ] as const) {
      const meant =
        theme === 'dark'
          ? over([237, 237, 247], 0.29, over([118, 118, 128], 0.24, [...under]))
          : [255, 255, 255]
      for (const [k, level] of read[backdrop]!.entries())
        expect(Math.abs(level - meant[k]!), `${backdrop} ${k}`).toBeLessThanOrEqual(2)
    }
  })

for (const platform of ['ios', 'macos'] as const)
  test(`9. the slider is the ${platform}'s, held and dragged`, async ({ page }) => {
    const sizes = {
      ios: { rest: [37, 24, 12], held: [59, 38, 19] },
      macos: { rest: [20, 16, 8], held: [29, 24, 10.5] },
    }[platform]
    await open(page, 'controls', { platform })
    const slider = page.getByRole('slider', { name: 'Level' }),
      thumb = slider.locator('[data-glass]'),
      track = slider.locator('.meniscus-glass-slider-track')
    // Box and corner of the thumb, the track's box, and where its fill ends.
    const read = async () => {
      const [knob, bar] = await Promise.all(
        [thumb, track].map((locator) =>
          locator.evaluate((element) => {
            const box = element.getBoundingClientRect(),
              fill = element.firstElementChild?.getBoundingClientRect()
            return {
              x: box.x + box.width / 2,
              y: box.y + box.height / 2,
              width: box.width,
              height: box.height,
              radius: parseFloat(getComputedStyle(element).borderTopLeftRadius),
              left: box.left,
              right: box.right,
              fill: fill?.right ?? 0,
            }
          }),
        ),
      )
      return { knob: knob!, bar: bar!, value: Number(await slider.getAttribute('aria-valuenow')) }
    }
    const rest = await read()
    expect([rest.knob.width, rest.knob.height, rest.knob.radius]).toEqual(sizes.rest)

    await page.mouse.move(rest.knob.x + 3, rest.knob.y)
    await page.mouse.down()
    await page.waitForTimeout(700)
    const held = await read()
    expect(held.value, 'no jump').toBe(rest.value)
    expect([held.knob.width, held.knob.height, held.knob.radius]).toEqual(sizes.held)
    expect(Math.abs(held.knob.x - rest.knob.x), 'about its middle').toBeLessThanOrEqual(0.5)
    expect(Math.abs(held.knob.y - rest.knob.y), 'about its middle').toBeLessThanOrEqual(0.5)
    expect(held.bar, 'the track as it was').toEqual(rest.bar)
    expect(Math.abs(held.bar.fill - held.knob.x), 'filled to its middle').toBeLessThanOrEqual(0.5)

    // Quickly, a few points a move.
    for (let k = 1; k <= 8; k++) await page.mouse.move(rest.knob.x + 3 + 6 * k, rest.knob.y)
    const moving = await read()
    expect(moving.knob.width, 'stretched along').toBeGreaterThan(sizes.held[0]!)
    expect(moving.knob.height, 'and thinner').toBeLessThan(sizes.held[1]!)

    const end = rest.bar.right - sizes.rest[0]! / 2
    await page.mouse.move(rest.bar.right + 40, rest.knob.y, { steps: 10 })
    await page.waitForTimeout(400)
    const pulled = await read()
    expect(pulled.value).toBe(100)
    expect(pulled.knob.x - end, 'follows a little way').toBeGreaterThan(1)
    expect(pulled.knob.x - end, 'only a little way').toBeLessThan(12)

    await page.mouse.up()
    await page.waitForTimeout(1200)
    const settled = await read()
    evidence[`slider/${platform}`] = { rest, held, moving, pulled, settled }
    expect([settled.knob.width, settled.knob.height]).toEqual(sizes.rest.slice(0, 2))
    expect(Math.abs(settled.knob.x - end), 'back at the end').toBeLessThanOrEqual(0.5)
    expect(settled.value).toBe(100)
  })
