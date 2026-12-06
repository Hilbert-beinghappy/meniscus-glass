import { expect, test, type Page } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

/*
 * Materials as data, each measured back over a synthetic backdrop (demo/materials.ts) against the
 * numbers it was measured with on Apple's glass (1 pt = 1 CSS px; levels 8-bit sRGB; θ the outward
 * normal's angle on screen: 0° right, 90° down). Failure cases, written before the engine:
 *   1. a material is not data: an id from the iOS table does not resolve in `materials`, or
 *      attachGlass({ material }) with an id or a Material object does not make the element glass;
 *   2. the original glass moved: `macos.pane` and `macos.dock` lay a filter other than
 *      `{ lens: 'pane', sized: true }` and `{ lens: 'pane', dockRim: true }` lay;
 *   3. a material's tone is not its own: over flat greys of 40, 120 and 200 its face differs from
 *      T(grey) by more than 2.5 levels, or over a colour a channel differs from T(Y) + g·(C − Y);
 *   4. a lens is not its law: over a grey ramp rising inward, what a pixel at depth d shows does not
 *      lie D(d) deeper (D of the exp, normalised or power law the material names) within
 *      0.6 pt + 8 %;
 *   5. a blur is not its own: across a step under the face, the 25–75 % width is not 1.349·σ
 *      (σ the material's, and the 0.5 px smoothing after a bend) within 0.4 pt + 12 %;
 *   6. a rim is mirrored or off its law: around the outline, what a `lift` rim adds is not
 *      a·f(θ)·r(d)·(255 − Y), or an `add` rim's is not k·f(θ)·r(d), within 3 levels + 10 % of
 *      its peak; or the top-left and top-right of the platter's law (lit, unlit) read alike;
 *   7. the light does not turn: after setLight(θ0) the Control Center button's lobes are not at
 *      θ0 and θ0 + 180°, or turning it repaints the map (an feImage's picture changes);
 *   8. no dispersion where declared, or dispersion where not: over a grey ramp the lock sheet's
 *      blue does not sample ΔB = 9.7·e^(−d/1.43) deeper and its red ΔR = −4.8·e^(−d/1.8) less deep
 *      than its green (within 0.6 pt + 15 %), the held lens's blue not deeper and red not less
 *      deep, or a platter's channels part at all;
 *   9. the held lens does not minify: its face shows the ramp 1/0.81 as steep as it is;
 *  10. no inner dark line: just inside the held lens's rim the face is not at least 2 levels
 *      darker than its tone;
 *  11. a scrim is not a scrim: it lays any map or bend, or its tone or blur is not its own;
 *  12. a material pays for what it does not declare: a filter has three displacement passes
 *      without dispersion, a luma (1 − Y) term without a `lift` rim, or a scrim any displacement;
 *      or the same material and size paints a second map;
 *  13. the macOS rims cannot be stated as data: a mirrored table of mix and add by the angle from
 *      the vertical and the depth (an outer pixel 0.594·body + 87 on top, 0.5·body on a side, a
 *      white-mix tail) is not drawn as stated; or what is drawn outside the shape (a near-black
 *      hairline, a shadow below) does not reach the page.
 * The numbers each test reads, and a gallery of the iOS materials in both themes and the
 * dispersing ones over colour bars, are written as the test's output.
 */
const evidence: Record<string, unknown> = {}
test.afterAll(async () => {
  await writeFile(
    test.info().outputPath('materials.json'),
    JSON.stringify(evidence, null, 2) + '\n',
  )
})

const rad = (degrees: number) => (degrees * Math.PI) / 180
const mod = (value: number, by: number) => ((value % by) + by) % by
type Law = (d: number) => number
const exp =
  (amplitude: number, decay: number, width: number): Law =>
  (d) =>
    d >= width ? 0 : amplitude * (Math.exp(-d / decay) - Math.exp(-width / decay))
const normalized = (decay: number) => exp(7.92 * decay, decay, 2.91 * decay)
const power =
  (amplitude: number, width: number, profile: number): Law =>
  (d) =>
    d >= width ? 0 : amplitude * (1 - d / width) ** profile
// Straight between points (depth, value), nothing past the last.
const points =
  (list: [number, number][]): Law =>
  (d) => {
    if (d <= list[0]![0]) return list[0]![1]
    for (let k = 1; k < list.length; k++)
      if (d <= list[k]![0]) {
        const [d0, v0] = list[k - 1]!,
          [d1, v1] = list[k]!
        return v0 + ((v1 - v0) * (d - d0)) / (d1 - d0)
      }
    return 0
  }

// The angular laws of the reports, in screen angles.
type Angular = (theta: number) => number
const diagonal: Angular = (t) => Math.cos(rad(t - 45)) ** 2
const home =
  (lobe = 90): Angular =>
  (t) => {
    const a = mod(t, 360),
      ny = Math.abs(Math.sin(rad(a))),
      fromVertical = Math.min(Math.abs(a - 90), Math.abs(a - 270))
    if (a <= 90 || (a >= 180 && a <= 270)) return fromVertical <= lobe ? ny : 0
    const past = a < 180 ? a - 90 : a - 270
    return ny * Math.max(0, 1 - past / 10)
  }
const lobes =
  (light: number): Angular =>
  (t) =>
    Math.min(1, Math.max(0, Math.cos(rad(2 * (t - light)))))
const upward: Angular = (t) => 0.65 - 0.35 * Math.sin(rad(t))
const uniform: Angular = () => 1
const notched: Angular = (t) => Math.abs(Math.sin(rad(t - 135))) ** 0.54

interface Preset {
  w: number
  h: number
  r: number
  blur: number
  bends: boolean
  lens?: Law
  tone: { a: number; b: number; g?: number }
  rim?: {
    mode: 'add' | 'lift'
    amount: number
    law: Angular
    radial: [number, number][]
  }
}
const platterRadial: [number, number][] = [
  [0, 0.35],
  [0.125, 0.5],
  [0.5, 1],
  [0.875, 0.5],
  [1.3, 0],
]
const homeRadial: [number, number][] = [
  [0, 1],
  [1 / 3, 1],
  [2 / 3, 0.75],
  [1, 0.47],
  [4 / 3, 0],
]
const ccRadial: [number, number][] = [
  [0, 1],
  [0.15, 1],
  [0.7, 0.6],
  [1, 0],
]
const presets: Record<string, Preset> = {
  'ios.platter': {
    ...{ w: 300, h: 90, r: 24, blur: 3, bends: true, lens: normalized(2.7) },
    tone: { a: 19, b: 1 },
    rim: { mode: 'lift', amount: 0.48, law: diagonal, radial: platterRadial },
  },
  'ios.button': {
    ...{ w: 80, h: 80, r: 40, blur: 3, bends: true, lens: normalized(2.9) },
    tone: { a: 19, b: 1 },
    rim: { mode: 'lift', amount: 0.5, law: diagonal, radial: platterRadial },
  },
  'ios.platter.flat': {
    ...{ w: 300, h: 66, r: 24, blur: 3, bends: true, lens: exp(2.25, 2.39, 6.91) },
    tone: { a: 19, b: 1 },
    rim: { mode: 'lift', amount: 0.48 * 0.4, law: diagonal, radial: platterRadial },
  },
  'ios.pill': {
    ...{ w: 78, h: 30, r: 15, blur: 2.67, bends: true, lens: normalized(1.22) },
    tone: { a: 27, b: 0.69 },
    rim: { mode: 'add', amount: 64, law: home(50), radial: homeRadial },
  },
  'ios.folder': {
    ...{ w: 64, h: 64, r: 17, blur: 1.67, bends: true, lens: exp(50.3, 6.35, 18.5) },
    tone: { a: -2, b: 1.21 },
    rim: { mode: 'add', amount: 90, law: home(), radial: homeRadial },
  },
  'ios.dock': {
    ...{ w: 368, h: 103, r: 38, blur: 4, bends: true, lens: exp(50.3, 6.35, 18.5) },
    tone: { a: 9.7, b: 0.805 },
    rim: { mode: 'add', amount: 52, law: home(), radial: homeRadial },
  },
  'ios.cc.button': {
    ...{ w: 70, h: 70, r: 35, blur: 0, bends: true, lens: exp(49.5, 2.8, 7.3) },
    tone: { a: 49, b: 0.9, g: 1.6 },
    rim: { mode: 'add', amount: 110, law: lobes(80), radial: ccRadial },
  },
  'ios.cc.module': {
    ...{ w: 155, h: 155, r: 32, blur: 0, bends: true, lens: exp(48, 6, 16.5) },
    tone: { a: 49, b: 0.9, g: 1.6 },
    rim: {
      ...{ mode: 'add', amount: 82.5, law: lobes(80) },
      radial: [
        [0, 1],
        [1 / 6, 1],
        [1 / 2, 0.92],
        [5 / 6, 0.63],
        [7 / 6, 0.05],
        [4 / 3, 0],
      ],
    },
  },
  'ios.panel': {
    ...{ w: 306, h: 353, r: 39, blur: 0, bends: true, lens: exp(51, 7.4, 15.5) },
    tone: { a: 13, b: 1.09 },
    rim: {
      ...{ mode: 'lift', amount: 1, law: upward },
      radial: [
        [0, 1],
        [0.5, 1],
        [1, 0],
      ],
    },
  },
  'ios.app.control': {
    ...{ w: 44, h: 44, r: 22, blur: 3, bends: true, lens: normalized(2.7) },
    tone: { a: 9, b: 1 },
    rim: {
      ...{ mode: 'add', amount: 12, law: uniform },
      radial: [
        [0, 1],
        [0.5, 1],
        [1, 0],
      ],
    },
  },
  'ios.app.search': {
    ...{ w: 346, h: 48, r: 24, blur: 3, bends: true, lens: normalized(2.7) },
    tone: { a: 10, b: 1 },
    rim: {
      ...{ mode: 'add', amount: 45, law: notched },
      radial: [
        [0, 1],
        [0.5, 1],
        [1, 0],
      ],
    },
  },
  'ios.lens': {
    ...{ w: 142, h: 44, r: 22, blur: 0, bends: true },
    tone: { a: -2.5, b: 1 },
    rim: {
      ...{ mode: 'add', amount: 145, law: notched },
      radial: [...ccRadial, [7 / 6, -5 / 145], [1.5, 0]],
    },
  },
  'ios.lockSheet': {
    ...{ w: 402, h: 300, r: 40, blur: 0, bends: true, lens: power(24.6, 31.3, 2.33) },
    tone: { a: 0, b: 0.93, g: 0.93 },
    rim: {
      ...{ mode: 'lift', amount: 0.07, law: uniform },
      radial: [
        [0, 1],
        [1, 1],
        [2, 0],
      ],
    },
  },
  'ios.scrim.nc': {
    ...{ w: 400, h: 300, r: 0, blur: 0, bends: false },
    tone: { a: 0, b: 0.448, g: 0.448 },
  },
  'ios.scrim.cc': {
    ...{ w: 400, h: 300, r: 0, blur: 8, bends: false },
    tone: { a: 10, b: 0.4, g: 0.4 },
  },
  'ios.scrim.folder': {
    ...{ w: 400, h: 300, r: 0, blur: 8.75, bends: false },
    tone: { a: 9.5, b: 0.78, g: 0.78 },
  },
  'ios.scrim.wallpaper': {
    ...{ w: 400, h: 300, r: 0, blur: 0, bends: false },
    tone: { a: 15, b: 0.69, g: 0.69 },
  },
}
const tone = (preset: Preset, y: number) =>
  Math.min(255, Math.max(0, preset.tone.a + preset.tone.b * y))
const luma = ([r, g, b]: number[]) => 0.2126 * r! + 0.7152 * g! + 0.0722 * b!

const x0 = 100,
  y0 = 100
async function open(page: Page, id: string, query: Record<string, string | number> = {}) {
  const preset = presets[id]!
  const search = new URLSearchParams(
    Object.entries({ material: id, w: preset.w, h: preset.h, r: preset.r, ...query }).map(
      ([key, value]) => [key, String(value)],
    ),
  )
  await page.goto(`/materials.html?${search}`)
  await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
    timeout: 5000,
  })
  await page.waitForTimeout(150)
}

// The page's pixels around the glass, read at the device's own; `at` takes CSS px.
async function pixels(page: Page, pad = 12) {
  const preset = presets[new URL(page.url()).searchParams.get('material')!],
    w = Number(new URL(page.url()).searchParams.get('w') ?? preset?.w),
    h = Number(new URL(page.url()).searchParams.get('h') ?? preset?.h)
  const clip = { x: x0 - pad, y: y0 - pad, width: w + 2 * pad, height: h + 2 * pad }
  const png = await page.screenshot({ clip, scale: 'device' })
  const { scale, data, width } = await page.evaluate(
    async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const canvas = new OffscreenCanvas(image.width, image.height),
        context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      return {
        scale: devicePixelRatio,
        width: image.width,
        data: [...context.getImageData(0, 0, image.width, image.height).data],
      }
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )
  // The device pixel holding a CSS point, and its centre in CSS px.
  const at = (x: number, y: number) => {
    const i = Math.floor((x - clip.x) * scale),
      j = Math.floor((y - clip.y) * scale),
      k = (j * width + i) * 4
    return {
      rgb: [data[k]!, data[k + 1]!, data[k + 2]!],
      centre: [clip.x + (i + 0.5) / scale, clip.y + (j + 0.5) / scale] as const,
    }
  }
  return { scale, at }
}

// Depth inside a rounded rectangle and the outward normal's angle, for a point (CSS px).
function geometry(x: number, y: number, w: number, h: number, r: number) {
  const cx = x - (x0 + w / 2),
    cy = y - (y0 + h / 2)
  const qx = Math.abs(cx) - w / 2 + r,
    qy = Math.abs(cy) - h / 2 + r
  if (qx > 0 && qy > 0)
    return {
      depth: r - Math.hypot(qx, qy),
      theta: mod((Math.atan2(Math.sign(cy) * qy, Math.sign(cx) * qx) * 180) / Math.PI, 360),
    }
  return qx > qy
    ? { depth: -qx + r, theta: cx > 0 ? 0 : 180 }
    : { depth: -qy + r, theta: cy > 0 ? 90 : 270 }
}
// The outline point whose outward normal is at θ, `d` inside it.
function along(theta: number, d: number, w: number, h: number, r: number) {
  const c = Math.cos(rad(theta)),
    s = Math.sin(rad(theta))
  if (Math.abs(s) < 1e-9) return [c > 0 ? x0 + w - d : x0 + d, y0 + h / 2] as const
  if (Math.abs(c) < 1e-9) return [x0 + w / 2, s > 0 ? y0 + h - d : y0 + d] as const
  const cx = c > 0 ? x0 + w - r : x0 + r,
    cy = s > 0 ? y0 + h - r : y0 + r
  return [cx + c * (r - d), cy + s * (r - d)] as const
}

test.describe('materials are data', () => {
  test('every iOS id resolves and attaches; a Material object attaches too', async ({ page }) => {
    await open(page, 'ios.platter')
    const known = await page.evaluate(
      (ids) => {
        const { materials } = (window as unknown as { meniscus: { materials: object } }).meniscus
        return ids.filter((id) => !(id in materials))
      },
      [...Object.keys(presets), 'macos.dock', 'macos.pane'],
    )
    expect(known, 'ids missing from materials').toEqual([])
    const attached = await page.evaluate(async () => {
      const { attachGlass, materials } = (
        window as unknown as {
          meniscus: typeof import('../src/index.js')
        }
      ).meniscus
      const element = document.createElement('div')
      element.dataset.glass = ''
      element.style.cssText = 'left:600px;top:300px;width:120px;height:60px;border-radius:20px'
      document.body.append(element)
      attachGlass(element, { material: { ...materials['ios.platter'], blur: 6 } })
      while (element.dataset.refracting !== 'true') await new Promise(requestAnimationFrame)
      return element.style.getPropertyValue('--glass-blur')
    })
    expect(attached).toBe('6px')
  })

  test('macos.pane and macos.dock lay what the original options lay', async ({ page }) => {
    await open(page, 'ios.platter')
    const pairs = await page.evaluate(async () => {
      const { attachGlass } = (window as unknown as { meniscus: typeof import('../src/index.js') })
        .meniscus
      const filterOf = async (options: Parameters<typeof attachGlass>[1]) => {
        const element = document.createElement('div')
        element.dataset.glass = ''
        element.style.cssText = 'left:600px;top:300px;width:160px;height:70px;border-radius:22px'
        document.body.append(element)
        attachGlass(element, options)
        while (element.dataset.refracting !== 'true') await new Promise(requestAnimationFrame)
        const id = element.style.getPropertyValue('--refract').match(/#([^)]+)\)/)![1]!
        return (document.getElementById(id)!.outerHTML + element.style.cssText).replaceAll(id, 'ID')
      }
      return [
        [await filterOf({ material: 'macos.pane' }), await filterOf({ lens: 'pane', sized: true })],
        [
          await filterOf({ material: 'macos.dock' }),
          await filterOf({ lens: 'pane', dockRim: true }),
        ],
      ]
    })
    for (const [material, original] of pairs) expect(material).toBe(original)
  })
})

test.describe('tone', () => {
  for (const id of Object.keys(presets))
    test(`${id}: T(Y) over flat greys`, async ({ page }) => {
      const preset = presets[id]!,
        read: Record<number, number[]> = {}
      for (const grey of [40, 120, 200]) {
        await open(page, id, { backdrop: 'flat', grey })
        const { at } = await pixels(page)
        const face = at(x0 + preset.w / 2, y0 + preset.h / 2).rgb
        read[grey] = face
        for (const channel of face)
          expect(Math.abs(channel - tone(preset, grey)), `${id} over ${grey}`).toBeLessThanOrEqual(
            2.5,
          )
      }
      evidence[`tone ${id}`] = read
    })

  // The dark Dock fully tinted (the system's slider at 1) is 34 + 0.32·Y up to white, its table
  // lifted for that curve rather than the clear one's.
  test('macos.dock fully tinted (dark): 34 + 0.32·Y over greys up to white', async ({ page }) => {
    const read: Record<number, number[]> = {}
    for (const grey of [128, 176, 200, 255]) {
      await page.goto(
        `/materials.html?material=macos.dock&w=200&h=80&r=24&theme=dark&tint=1&backdrop=flat&grey=${grey}`,
      )
      await expect(page.locator('[data-glass]')).toHaveAttribute('data-refracting', 'true', {
        timeout: 5000,
      })
      await page.waitForTimeout(150)
      const { at } = await pixels(page)
      const face = at(x0 + 100, y0 + 40).rgb
      read[grey] = face
      for (const channel of face)
        expect(Math.abs(channel - (34 + 0.32 * grey)), `over ${grey}`).toBeLessThanOrEqual(2.5)
    }
    evidence['tone macos.dock tinted'] = read
  })

  for (const id of ['ios.cc.button', 'ios.platter'])
    test(`${id}: the colour's distance from grey times g`, async ({ page }) => {
      const preset = presets[id]!,
        colour = [110, 80, 60]
      await open(page, id, { backdrop: 'colour', rgb: colour.join(',') })
      const { at } = await pixels(page)
      const face = at(x0 + preset.w / 2, y0 + preset.h / 2).rgb,
        y = luma(colour),
        expected = colour.map((c) => tone(preset, y) + (preset.tone.g ?? 1) * (c - y))
      evidence[`colour ${id}`] = { face, expected }
      face.forEach((channel, k) =>
        expect(Math.abs(channel - expected[k]!)).toBeLessThanOrEqual(2.5),
      )
    })
})

test.describe('lens', () => {
  test.use({ deviceScaleFactor: 2 })
  for (const [id, preset] of Object.entries(presets).filter(([, preset]) => preset.lens))
    test(`${id}: D(d) over a ramp`, async ({ page }) => {
      const lens = preset.lens!,
        slope = Math.min(4, 170 / (lens(0) + 10)),
        base = 30
      await open(page, id, { backdrop: 'ramp', base, slope })
      const { at, scale } = await pixels(page)
      const rimEnd = preset.rim ? Math.max(...preset.rim.radial.map(([d]) => d)) : 0
      const read: [number, number, number][] = []
      for (let row = 0; (row + 0.5) / scale < preset.h / 2; row++) {
        const d = (row + 0.5) / scale
        if (d < Math.max(1.5, rimEnd + 0.25) || lens(d) === 0) continue
        // Across a straight run of the top, its dither's median; a round one's middle alone.
        const columns = preset.w / 2 - preset.r > 6 ? [-6, -3, 0, 3, 6] : [0]
        const levels = columns
          .map((dx) => at(x0 + preset.w / 2 + dx, y0 + d).rgb[1]!)
          .sort((a, b) => a - b)
        const level = levels[Math.floor(levels.length / 2)]!
        const source = ((level - preset.tone.a) / preset.tone.b - base) / slope
        read.push([d, source - d, lens(d)])
      }
      evidence[`lens ${id}`] = read
      expect(read.length).toBeGreaterThan(2)
      for (const [d, shown, meant] of read)
        expect(Math.abs(shown - meant), `${id} at ${d.toFixed(2)}pt`).toBeLessThanOrEqual(
          0.6 + 0.08 * meant,
        )
    })
})

test.describe('blur', () => {
  test.use({ deviceScaleFactor: 2 })
  for (const [id, preset] of Object.entries(presets))
    test(`${id}: σ across a step`, async ({ page }) => {
      const low = 60,
        high = 180
      await open(page, id, { backdrop: 'step', low, high })
      const { at } = await pixels(page)
      const sigma = Math.hypot(preset.blur, preset.bends ? 0.5 : 0),
        reach = Math.ceil(4 * sigma + 3)
      const share = (x: number) => {
        const level = at(x, y0 + preset.h / 2).rgb[1]!
        return ((level - preset.tone.a) / preset.tone.b - low) / (high - low)
      }
      // Where the step crosses a quarter and three quarters, read straight between half pixels.
      const cross = (target: number) => {
        for (let x = x0 + preset.w / 2 - reach; x < x0 + preset.w / 2 + reach; x += 0.5) {
          const a = share(x),
            b = share(x + 0.5)
          if (a <= target && b > target) return x + (0.5 * (target - a)) / (b - a)
        }
        return NaN
      }
      const shown = (cross(0.75) - cross(0.25)) / 1.349
      evidence[`blur ${id}`] = { shown, meant: sigma }
      expect(Math.abs(shown - sigma), id).toBeLessThanOrEqual(0.4 + 0.12 * sigma)
    })
})

test.describe('rim', () => {
  test.use({ deviceScaleFactor: 3 })
  const angles = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]
  for (const [id, preset] of Object.entries(presets).filter(([, preset]) => preset.rim))
    test(`${id}: f(θ)·r(d) around the outline`, async ({ page }) => {
      const grey = 100,
        rim = preset.rim!
      await open(page, id, { backdrop: 'flat', grey })
      const { at } = await pixels(page)
      const face = tone(preset, grey),
        radial = points(rim.radial),
        peak = Math.max(...rim.radial.map(([, v]) => v))
      const size = rim.mode === 'add' ? rim.amount : rim.amount * (255 - face)
      const read: Record<string, number[]> = {}
      // Not on a straight side's end, where a capsule's cap and its side meet; nor on a pixel the
      // outline crosses, part backdrop (a corner's above all).
      for (const theta of angles) {
        const depths = rim.radial.filter(([, v]) => v > 0.4 * peak).map(([d]) => d)
        const d = (Math.min(...depths) + Math.max(...depths)) / 2
        const [x, y] = along(theta, Math.max(0.5, d), preset.w, preset.h, preset.r)
        const pixel = at(x, y),
          where = geometry(...pixel.centre, preset.w, preset.h, preset.r)
        const meant = size * rim.law(where.theta) * radial(where.depth),
          shown = pixel.rgb[1]! - face
        read[theta] = [where.theta, where.depth, shown, meant]
        expect(
          Math.abs(shown - meant),
          `${id} at θ ${where.theta.toFixed(1)}°, ${where.depth.toFixed(2)}pt`,
        ).toBeLessThanOrEqual(3 + 0.1 * size * peak)
      }
      evidence[`rim ${id}`] = read
    })

  test('ios.platter: top-left lit, top-right not (not mirrored)', async ({ page }) => {
    const preset = presets['ios.platter']!
    await open(page, 'ios.platter', { backdrop: 'flat', grey: 100 })
    const { at } = await pixels(page)
    const corner = (theta: number) =>
      at(...along(theta, 0.5, preset.w, preset.h, preset.r)).rgb[1]! - tone(preset, 100)
    const read = { topLeft: corner(225), topRight: corner(315) }
    evidence['rim platter corners'] = read
    expect(read.topLeft).toBeGreaterThan(30)
    expect(read.topRight).toBeLessThan(4)
  })

  test('ios.platter: the radial profile on the top edge', async ({ page }) => {
    const preset = presets['ios.platter']!,
      rim = preset.rim!
    await open(page, 'ios.platter', { backdrop: 'flat', grey: 100 })
    const { at } = await pixels(page)
    const face = tone(preset, 100),
      read: number[][] = []
    for (let row = 0; row < 6; row++) {
      const d = (row + 0.5) / 3,
        shown = at(x0 + preset.w / 2, y0 + d).rgb[1]! - face
      read.push([d, shown, rim.amount * 0.5 * points(rim.radial)(d) * (255 - face)])
    }
    evidence['rim platter radial'] = read
    for (const [, shown, meant] of read) expect(Math.abs(shown! - meant!)).toBeLessThanOrEqual(4)
  })

  test('ios.lens: a dark line just inside the rim', async ({ page }) => {
    const preset = presets['ios.lens']!
    await open(page, 'ios.lens', { backdrop: 'flat', grey: 128 })
    const { at } = await pixels(page)
    const face = tone(preset, 128),
      added = [0, 1, 2, 3, 4, 5, 6].map((row) => at(x0 + 40, y0 + (row + 0.5) / 3).rgb[1]! - face)
    evidence['rim lens line'] = added
    expect(added[0]).toBeGreaterThan(100)
    expect(added[3]).toBeLessThanOrEqual(-2)
    expect(Math.abs(added[6]!)).toBeLessThanOrEqual(1.5)
  })

  test('ios.cc.button: setLight turns the lobes and paints nothing', async ({ page }) => {
    const preset = presets['ios.cc.button']!,
      rim = preset.rim!
    await open(page, 'ios.cc.button', { backdrop: 'flat', grey: 100 })
    const maps = () =>
      page.evaluate(() => [...document.querySelectorAll('feImage')].map((node) => node.outerHTML))
    const before = await maps(),
      read: Record<number, number[]> = {}
    for (const light of [80, 20, 135]) {
      await page.evaluate((light) => {
        ;(window as unknown as { glass: { setLight(value: number): void } }).glass.setLight(light)
      }, light)
      await page.waitForTimeout(100)
      const { at } = await pixels(page)
      const lobe = (theta: number) =>
        at(...along(theta, 0.3, preset.w, preset.h, preset.r)).rgb[1]! - tone(preset, 100)
      read[light] = [lobe(light), lobe(light + 180), lobe(light + 45), lobe(light + 90)]
      expect(read[light]![0]).toBeGreaterThan(0.7 * rim.amount)
      expect(read[light]![1]).toBeGreaterThan(0.7 * rim.amount)
      expect(read[light]![2]).toBeLessThan(4)
      expect(read[light]![3]).toBeLessThan(4)
    }
    evidence['rim cc light'] = read
    expect(await maps()).toEqual(before)
  })
})

test.describe('dispersion', () => {
  test.use({ deviceScaleFactor: 2 })
  const channels = async (page: Page, id: string, slope: number) => {
    const preset = presets[id]!,
      { at } = await pixels(page),
      read: number[][] = []
    for (let row = 1; row < 12; row++) {
      const d = (row + 0.5) / 2,
        [r, g, b] = at(x0 + preset.w / 2, y0 + d).rgb
      // Every channel's level is b·(the ramp where it sampled) plus the same rim: their
      // differences are how much deeper each sampled, in pt.
      read.push([d, (b! - g!) / (preset.tone.b * slope), (r! - g!) / (preset.tone.b * slope)])
    }
    return read
  }
  test('ios.lockSheet: blue deeper, red less deep, by the measured laws', async ({ page }) => {
    const slope = 3
    await open(page, 'ios.lockSheet', { backdrop: 'ramp', base: 20, slope })
    const read = await channels(page, 'ios.lockSheet', slope),
      blue = exp(9.7, 1.43, 6),
      red = exp(-4.8, 1.8, 6)
    evidence['dispersion lockSheet'] = read.map(([d, b, r]) => [d, b, blue(d!), r, red(d!)])
    for (const [d, b, r] of read) {
      expect(Math.abs(b! - blue(d!)), `blue at ${d}`).toBeLessThanOrEqual(0.6 + 0.15 * blue(d!))
      expect(Math.abs(r! - red(d!)), `red at ${d}`).toBeLessThanOrEqual(0.6 + 0.15 * -red(d!))
    }
  })
  test('ios.lens: blue deeper and red less deep; a platter not at all', async ({ page }) => {
    const slope = 3
    await open(page, 'ios.lens', { backdrop: 'ramp', base: 20, slope })
    const lens = await channels(page, 'ios.lens', slope)
    await open(page, 'ios.platter', { backdrop: 'ramp', base: 20, slope })
    const platter = await channels(page, 'ios.platter', slope)
    evidence['dispersion lens'] = lens
    evidence['dispersion platter'] = platter
    expect(lens[0]![1]).toBeGreaterThan(0.4)
    expect(lens[0]![2]).toBeLessThan(-0.2)
    for (const [, b, r] of platter) {
      expect(Math.abs(b!)).toBeLessThanOrEqual(0.2)
      expect(Math.abs(r!)).toBeLessThanOrEqual(0.2)
    }
  })
  test('over colour bars (screenshots)', async ({ page }) => {
    for (const id of ['ios.lockSheet', 'ios.lens']) {
      await open(page, id, { backdrop: 'bars' })
      await page.screenshot({
        path: test.info().outputPath(`bars-${id}.png`),
        clip: { x: x0 - 10, y: y0 - 10, width: presets[id]!.w + 20, height: 80 },
      })
    }
  })
})

test('ios.lens: the face shows the ramp at 0.81×', async ({ page }) => {
  const preset = presets['ios.lens']!,
    slope = 2,
    base = 40
  await open(page, 'ios.lens', { backdrop: 'ramp', base, slope })
  const { at } = await pixels(page)
  const source = (y: number) =>
    ((at(x0 + preset.w / 2, y0 + y).rgb[1]! - preset.tone.a) / preset.tone.b - base) / slope
  const steepness = (source(30.5) - source(14.5)) / 16
  evidence['minify lens'] = steepness
  expect(Math.abs(steepness - 1 / 0.81)).toBeLessThanOrEqual(0.04)
})

test.describe('cost', () => {
  const primitives = (page: Page) =>
    page.evaluate(() => {
      const element = document.querySelector<HTMLElement>('[data-glass]')!,
        id = element.style.getPropertyValue('--refract').match(/#([^)]+)\)/)![1]!,
        filter = document.getElementById(id)!
      return {
        displacements: filter.querySelectorAll('feDisplacementMap').length,
        images: filter.querySelectorAll('feImage').length,
        headroom: [...filter.querySelectorAll('feColorMatrix')].filter((node) =>
          node.getAttribute('values')?.startsWith('-0.2126'),
        ).length,
      }
    })
  test('only what a material declares is in its filter', async ({ page }) => {
    const read: Record<string, unknown> = {}
    for (const [id, displacements, headroom] of [
      ['ios.platter', 1, 1],
      ['ios.folder', 1, 0],
      ['ios.lockSheet', 3, 1],
      ['ios.lens', 3, 0],
      ['ios.scrim.cc', 0, 0],
    ] as const) {
      await open(page, id)
      const counts = await primitives(page)
      read[id] = counts
      expect(counts.displacements, id).toBe(displacements)
      expect(counts.headroom, id).toBe(headroom)
      if (id.startsWith('ios.scrim.')) expect(counts.images, id).toBe(0)
    }
    evidence.cost = read
  })
  test('the same material and size share one map', async ({ page }) => {
    await open(page, 'ios.platter')
    const shared = await page.evaluate(() => {
      const { lens, materials } = (
        window as unknown as { meniscus: typeof import('../src/index.js') }
      ).meniscus
      const a = lens(300, 90, 24, materials['ios.platter'], 'light', undefined),
        b = lens(300, 90, 24, materials['ios.platter'], 'light', undefined),
        c = lens(300, 90, 24, materials['ios.button'], 'light', undefined)
      return { same: a === b, other: a !== c }
    })
    expect(shared).toEqual({ same: true, other: true })
  })
})

test.describe('macOS as data', () => {
  // A rim stated as macOS measures it (at 2x): mirrored about both axes, by the angle from the
  // vertical; its outermost device pixel a mix and an add, the five after it a white mix.
  test.use({ deviceScaleFactor: 2 })
  const row = (outer: [number, number]): [number, number][] => [
    outer,
    [0.075, 0.075 * 255],
    [0.042, 0.042 * 255],
    [0.027, 0.027 * 255],
    [0.016, 0.016 * 255],
    [0.007, 0.007 * 255],
  ]
  const table = {
    rows: [
      row([0.406, 87]),
      row([0.3, 60]),
      row([0.2, 30]),
      row([0.25, 10]),
      row([0.35, 0]),
      row([0.45, 0]),
      row([0.5, 0]),
    ],
    depths: [0.5, 0.75, 1.25, 1.75, 2.25, 2.75],
    fade: 3.25,
  }
  test('a vertical mix-and-add table rim and what lies outside the shape', async ({ page }) => {
    await open(page, 'ios.platter', { backdrop: 'flat', grey: 128 })
    const read = await page.evaluate(async (table) => {
      const { attachGlass } = (window as unknown as { meniscus: typeof import('../src/index.js') })
        .meniscus
      document.querySelector('[data-glass]')!.remove()
      const element = document.createElement('div')
      element.dataset.glass = ''
      element.style.cssText = 'left:300px;top:300px;width:200px;height:100px;border-radius:30px'
      document.body.append(element)
      attachGlass(element, {
        material: {
          blur: 0,
          tone: { curve: [0, 1], gain: 1 },
          rim: { mode: 'table', width: 'pixel', table },
          outside: { hairline: 0.87, shadow: { y: 4, blur: 6, opacity: 0.4 } },
        },
      })
      while (element.dataset.refracting !== 'true') await new Promise(requestAnimationFrame)
      return true
    }, table)
    expect(read).toBe(true)
    await page.waitForTimeout(150)
    const png = await page.screenshot({ clip: { x: 290, y: 290, width: 220, height: 130 } })
    const level = await page.evaluate(
      async ([src, points]) => {
        const image = new Image()
        image.src = src!
        await image.decode()
        const canvas = new OffscreenCanvas(image.width, image.height),
          context = canvas.getContext('2d')!
        context.drawImage(image, 0, 0)
        return (points as unknown as [number, number][]).map(
          ([x, y]) => context.getImageData(x, y, 1, 1).data[1]!,
        )
      },
      [
        `data:image/png;base64,${png.toString('base64')}`,
        [
          [220, 20], // the top's outermost pixel
          [220, 21], // the next
          [20, 120], // a side's outermost pixel
          [220, 100], // the face
          [220, 19], // just outside the top: the hairline
          [220, 12], // above the top
          [220, 228], // below the bottom: the shadow
        ] as unknown as string,
      ],
    )
    const [top, tail, side, face, hairline, above, below] = level
    evidence['macos table'] = { top, tail, side, face, hairline, above, below }
    expect(face).toBe(128)
    expect(Math.abs(top! - (0.594 * 128 + 87))).toBeLessThanOrEqual(2)
    expect(Math.abs(tail! - (128 + 0.075 * (255 - 128)))).toBeLessThanOrEqual(2)
    expect(Math.abs(side! - 0.5 * 128)).toBeLessThanOrEqual(2)
    expect(Math.abs(hairline! - 0.13 * 128)).toBeLessThanOrEqual(4)
    expect(below!).toBeLessThan(above! - 8)
  })
})

test('gallery (screenshots)', async ({ page }) => {
  for (const theme of ['light', 'dark']) {
    await page.goto(`/materials.html?scene=gallery&backdrop=picture&theme=${theme}`)
    for (const glass of await page.locator('[data-glass]').all())
      await expect(glass).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
    await page.waitForTimeout(200)
    await page.screenshot({ path: test.info().outputPath(`gallery-${theme}.png`) })
  }
})
