import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { open, pixel } from './helpers.js'

/*
 * iOS's platter in the dark, and Apple's clear glass, against the platform's own (scripts/native-ab,
 * iOS 27.2 at 3x and macOS 27.0 at 1x, SwiftUI's `.glassEffect(.regular)` and `.glassEffect(.clear)`
 * over grey 128, docs/native-ab): a regular panel's face is 119 in the dark on iOS (198 light);
 * a clear one's 154 on iOS and 155 on the Mac in either theme, its outermost row and the next
 * lifted to white (+101 on iOS, +95 on the Mac's outermost point).
 *
 * Failure cases, written before the code:
 *   1. iOS's platter does not follow the dark: in the dark, over grey 128, `ios.platter` (and the
 *      card, sidebar and notification that iOS draws with it) is more than 3 levels off the
 *      native regular panel's 119;
 *   2. white ink on it in the dark is less legible than on a control's glass: over greys 128, 200
 *      and 255 white's contrast against the card's face is under 0.95 of its contrast against the
 *      `control`'s face over the same grey;
 *   3. the light one moved: in the light, over grey 128, `ios.platter` is not 147 (19 + Y) within
 *      2 levels;
 *   4. there is no clear glass: `ios.clear` or `macos.clear` is not a material, or the role
 *      `control.clear` does not take them on iOS and on the Mac;
 *   5. clear is not the platform's clear: over grey 128 its face is more than 3 levels off 154
 *      (iOS) or 155 (the Mac), in either theme;
 *   6. its rim is not clear glass's: over grey 128, in either theme, the brightest of the two rows
 *      inside its top edge is not at least 60 levels over its face;
 *   7. clear bends as a button's glass or the Dock's, not as clear glass: over a ramp rising 2
 *      levels a point down from its top, a 100pt panel 4pt in from its top does not show what lies
 *      24pt further in (the face 28pt in, past the bend, within 2pt's worth, and up to 5 levels
 *      more for the tail of iOS's rim of light, which reaches 7pt in: a button's bend showed 3.8pt
 *      further in, 40 levels short, the Dock's 8.3); or it is blurred more than 1.5pt (the
 *      platform's, 1.43pt under an eighth of the backdrop left sharp).
 *   8. clear glass is drawn as another glass's: a clear glass 160pt long drawn after one as long as
 *      its tile is one piece stretched, not the pieces a first one of its size is cut into; or a
 *      group of two with no spacing, their top edges on one line, bends there by which came first.
 *   9. iOS's clear rim is not the platform's, a device pixel at a time (the native A/B's own 3x
 *      pixels): over grey 128 the five rows inside its top edge are not 255, 255, 226, 184 and 178
 *      within 6, or the twelfth is not 161 within 4 (its tail); or over a cream (240, 232, 220) the
 *      third row is left dull, its blue under 240 (a lift by the room above its luminance leaves it
 *      near 232), or the fourth has lost its colour, red no more than 4 over blue. The platform's
 *      third row there reads (255, 252, 248), this one (255, 255, 252).
 *      Or down a side the pixel just outside it is not dark (the platform's 52 over grey 128: here
 *      not under 80), or the one just inside it is not its face (154 within 4).
 * What each case reads is written as the test's output (regular-clear.json).
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(
    test.info().outputPath('regular-clear.json'),
    JSON.stringify(evidence, null, 2) + '\n',
  )
})

const themes = ['light', 'dark'] as const
const linear = (level: number) => {
  const c = level / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (c: readonly number[]) =>
  0.2126 * linear(c[0]!) + 0.7152 * linear(c[1]!) + 0.0722 * linear(c[2]!)
const contrast = (a: readonly number[], b: readonly number[]) => {
  const [high, low] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (high! + 0.05) / (low! + 0.05)
}
const mean = (c: readonly number[]) => (c[0]! + c[1]! + c[2]!) / 3

/**
 * One glass of `material` (200 × 100, corner 16, at the page's (100, 100)) over a flat grey: its
 * face, and the first two device pixels inside its top edge, read off one screenshot of it at the
 * page's scale.
 */
async function material(page: Page, id: string, theme: string, grey: number) {
  await page.goto(
    `/materials.html?material=${id}&w=200&h=100&r=16&theme=${theme}&backdrop=flat&grey=${grey}`,
  )
  await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
    timeout: 5000,
  })
  await page.waitForTimeout(300)
  const clip = { x: 88, y: 88, width: 224, height: 124 }
  const png = await page.screenshot({ clip, scale: 'device' })
  return page.evaluate(
    async ({ src, clip }) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
      context.drawImage(image, 0, 0)
      const scale = devicePixelRatio,
        at = (x: number, y: number) =>
          [...context.getImageData(Math.floor(x * scale), Math.floor(y * scale), 1, 1).data].slice(
            0,
            3,
          )
      const top = (100 - clip.y) * scale
      return {
        face: at(200 - clip.x, 150 - clip.y),
        rows: [0, 1].map((k) => at(200 - clip.x, (top + k + 0.5) / scale)),
      }
    },
    { src: `data:image/png;base64,${png.toString('base64')}`, clip },
  )
}

/** Each role's tile over a flat grey (the components page's `roles` case). */
async function roleFace(page: Page, role: string) {
  const tile = page.getByTestId(role)
  await expect(tile).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  const box = (await tile.boundingBox())!
  return pixel(page, Math.round(box.x + box.width / 2), Math.round(box.y + box.height / 2))
}

test('1–2. iOS platter in the dark: the native panel, and white on it as legible as on a control', async ({
  page,
}) => {
  const read: Record<string, unknown> = {}
  const platter = await material(page, 'ios.platter', 'dark', 128)
  read['ios.platter dark 128'] = platter.face
  expect(Math.abs(mean(platter.face) - 119)).toBeLessThanOrEqual(3)
  for (const grey of [128, 200, 255]) {
    await open(page, 'roles', { platform: 'ios', theme: 'dark', extra: `grey=${grey}` })
    await page.waitForTimeout(1000)
    const control = await roleFace(page, 'control')
    for (const role of ['card', 'sidebar', 'notification']) {
      const face = await roleFace(page, role)
      const white = [255, 255, 255]
      read[`${role} dark ${grey}`] = {
        face,
        control,
        ratio: contrast(white, face),
        controlRatio: contrast(white, control),
      }
      if (grey === 128) expect(Math.abs(mean(face) - 119), `${role}`).toBeLessThanOrEqual(3)
      expect(contrast(white, face), `${role} over ${grey}`).toBeGreaterThanOrEqual(
        0.95 * contrast(white, control),
      )
    }
  }
  evidence['platter dark'] = read
})

test('3. iOS platter in the light stays 19 + Y', async ({ page }) => {
  const { face } = await material(page, 'ios.platter', 'light', 128)
  evidence['platter light'] = face
  for (const channel of face) expect(Math.abs(channel - 147)).toBeLessThanOrEqual(2)
})

test('4. clear glass is a material and a role', async ({ page }) => {
  await page.goto('/materials.html?material=ios.pill')
  const found = await page.evaluate(() => {
    const { materials, roles } = (
      window as unknown as { meniscus: typeof import('../src/index.js') }
    ).meniscus
    return {
      ios: 'ios.clear' in materials,
      macos: 'macos.clear' in materials,
      role: (roles as Record<string, unknown>)['control.clear'] ?? null,
    }
  })
  evidence['clear exists'] = found
  expect(found).toEqual({
    ios: true,
    macos: true,
    role: { ios: 'ios.clear', macos: 'macos.clear' },
  })
})

// Each at its platform's scale, as the native A/B read it: iOS at 3x, the Mac at 1x.
for (const [id, native, scale] of [
  ['ios.clear', 154, 3],
  ['macos.clear', 155, 1],
] as const)
  test.describe(id, () => {
    test.use({ deviceScaleFactor: scale })
    test(`5–6. ${id}: the platform's clear face and rim over grey 128`, async ({ page }) => {
      for (const theme of themes) {
        const { face, rows } = await material(page, id, theme, 128)
        evidence[`${id} ${theme}`] = { face, rows }
        expect(Math.abs(mean(face) - native), `${theme} face`).toBeLessThanOrEqual(3)
        expect(Math.max(...rows.map(mean)) - mean(face), `${theme} rim`).toBeGreaterThanOrEqual(60)
      }
    })
  })

test.describe('ios.clear, a pixel at a time', () => {
  test.use({ deviceScaleFactor: 3 })
  test('9. ios.clear: its rim of light a pixel at a time, and its sides dark', async ({ page }) => {
    const read = async (backdrop: string) => {
      await page.goto(`/materials.html?material=ios.clear&w=200&h=100&r=16&theme=light&${backdrop}`)
      await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
        timeout: 5000,
      })
      await page.waitForTimeout(300)
      const clip = { x: 88, y: 88, width: 224, height: 124 }
      const png = await page.screenshot({ clip, scale: 'device' })
      return page.evaluate(
        async ({ src, clip }) => {
          const image = new Image()
          image.src = src
          await image.decode()
          const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
          context.drawImage(image, 0, 0)
          const at = (x: number, y: number) =>
            [...context.getImageData(Math.floor(x), Math.floor(y), 1, 1).data].slice(0, 3)
          const top = (100 - clip.y) * 3,
            left = (100 - clip.x) * 3
          return {
            rows: Array.from({ length: 12 }, (_, k) => at((200 - clip.x) * 3, top + k + 0.5)),
            side: at(left - 0.5, (150 - clip.y) * 3),
            within: at(left + 0.5, (150 - clip.y) * 3),
          }
        },
        { src: `data:image/png;base64,${png.toString('base64')}`, clip },
      )
    }
    const grey = await read('backdrop=flat&grey=128'),
      cream = await read('backdrop=colour&rgb=240,232,220')
    evidence['ios.clear rim'] = { grey, cream }
    for (const [k, level] of [255, 255, 226, 184, 178].entries())
      expect(
        Math.abs(mean(grey.rows[k]!) - level),
        `row ${k}: ${grey.rows[k]}`,
      ).toBeLessThanOrEqual(6)
    expect(Math.abs(mean(grey.rows[11]!) - 161), `row 11: ${grey.rows[11]}`).toBeLessThanOrEqual(4)
    expect(cream.rows[2]![2], `over cream ${cream.rows[2]}`).toBeGreaterThanOrEqual(240)
    expect(cream.rows[3]![0]! - cream.rows[3]![2]!, `over cream ${cream.rows[3]}`).toBeGreaterThan(
      4,
    )
    expect(mean(grey.side), `just outside a side ${grey.side}`).toBeLessThan(80)
    expect(
      Math.abs(mean(grey.within) - 154),
      `just inside a side ${grey.within}`,
    ).toBeLessThanOrEqual(4)
  })
})

for (const id of ['ios.clear', 'macos.clear'] as const)
  test(`7. ${id}: its edge shows what lies toward the middle, all but sharp`, async ({ page }) => {
    await page.goto(
      `/materials.html?material=${id}&w=200&h=100&r=16&theme=light&backdrop=ramp&base=40&slope=2`,
    )
    await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
      timeout: 5000,
    })
    await page.waitForTimeout(300)
    // One screenshot of the whole glass: a lens's picture is whole only where its backdrop is.
    const clip = { x: 88, y: 88, width: 224, height: 124 },
      png = await page.screenshot({ clip, scale: 'device' })
    const { edge, face, blur } = await page.evaluate(
      async ({ src, clip, id }) => {
        const image = new Image()
        image.src = src
        await image.decode()
        const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
        context.drawImage(image, 0, 0)
        const at = (y: number) =>
          context.getImageData(
            Math.floor((200 - clip.x) * devicePixelRatio),
            Math.floor((y - clip.y) * devicePixelRatio),
            1,
            1,
          ).data[0]!
        const { materials } = (window as unknown as { meniscus: typeof import('../src/index.js') })
          .meniscus
        return { edge: at(104.5), face: at(128.5), blur: materials[id].blur }
      },
      { src: `data:image/png;base64,${png.toString('base64')}`, clip, id },
    )
    evidence[`${id} bend`] = { edge, face, blur }
    expect(edge - face, `4pt in ${edge}, 28pt in ${face}`).toBeGreaterThanOrEqual(-4)
    expect(edge - face, `4pt in ${edge}, 28pt in ${face}`).toBeLessThanOrEqual(
      id === 'ios.clear' ? 9 : 4,
    )
    expect(blur).toBeLessThanOrEqual(1.5)
  })

test('8. clear glass is cut and joined as its own size says, whatever was drawn before', async ({
  page,
}) => {
  await page.goto('/materials.html?material=ios.clear')
  const read = await page.evaluate(() => {
    const { lens, fuse, materials } = (
      window as unknown as { meniscus: typeof import('../src/index.js') }
    ).meniscus
    const clear = materials['ios.clear'],
      pieces = (width: number, space?: string) =>
        lens(width, 28, 8, clear, 'light', space).pieces.length,
      panel = { x: 0, y: 0, width: 180, height: 100, radius: 8 },
      strip = { x: 60, y: 0, width: 100, height: 44, radius: 8 },
      map = (shapes: (typeof panel)[]) => fuse(shapes, 0, clear, 'light', undefined).pieces[0]!.href
    return {
      // 31pt: its tile's own width at this height, one piece; both read the same short side.
      short: pieces(31),
      long: pieces(160),
      fresh: pieces(160, 'other'),
      same: map([panel, strip]) === map([strip, panel]),
    }
  })
  evidence['clear cut and joined'] = read
  expect(read.long, 'a long glass after a short one').toBe(read.fresh)
  expect(read.long).toBeGreaterThan(read.short)
  expect(read.same, 'a group either way round').toBe(true)
})
