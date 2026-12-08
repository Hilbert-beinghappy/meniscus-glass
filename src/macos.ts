import { dockLens } from './dock.js'
import {
  exponential,
  lines,
  turning,
  type Material,
  type Outside,
  type RimTable,
  type Themed,
} from './material.js'

/*
 * The Mac's glass besides the Dock's own (materials.ts), measured live on macOS 27 at 1 px = 1 pt
 * over generated wallpapers: each element's pixels read over nine flat greys (its tone, rim and
 * outline at once), over ramps (where each pixel samples, so the bend directly), over a step (the
 * blur) and over a muted colour checker (the colour's gain g, fitted as the filter draws it: the
 * checker blurred by the glass's σ, then T(Y) + g·(C − Y) over the body; the spreads first read for
 * it, mapped back through the grey response, were g / T′(Y), not g, 1.6–2.3 times too high). Every
 * glass bends inward, mirrored and pressed; none parts its colours (red and blue sample within 0.3
 * px of green, even where the bend turns 10 px per px); none tints a grey.
 *
 * The rim is vertical: lit on top and bottom alike, the crest fading through a corner (0.4 of the
 * straight edge's at 45°, as cos^2.64 of the angle from the vertical), nothing lit on a side, where
 * the outermost pixel is a ring of its own (darker on the Dock and Control Center, a little
 * brighter on a menu). Each is a table rim (material.ts), its outermost entry one device pixel
 * wide: [mix, add], out = (1 − mix)·toned + add, fitted over backdrops of 0, 128 and 255; some go on
 * inward a few pixels (their tail), each entry at its pixel's centre and the first held from the
 * outermost pixel's inner edge, as the pixels were read.
 */
const rad = (degrees: number) => (degrees * Math.PI) / 180
type Entry = readonly [number, number]
const vertical = (top: Entry, side: Entry, tail: readonly Entry[] = []): RimTable => ({
  depths: tail.length ? [1, 1, ...tail.map((_, k) => k + 1.5)] : [1],
  fade: tail.length + 1,
  rows: Array.from({ length: 7 }, (_, k) => {
    const crest = Math.abs(Math.cos(rad(15 * k))) ** 2.64,
      ring = Math.abs(Math.sin(rad(15 * k))) ** 2.64
    return [
      [crest * top[0] + ring * side[0], crest * top[1] + ring * side[1]],
      ...[...tail.slice(0, 1), ...tail].map(([mix, add]) => [crest * mix, crest * add] as const),
    ]
  }),
})
const rim = (table: Themed<RimTable>) => ({ mode: 'table', table, width: 'pixel' }) as const

/*
 * Control Center: its modules float on the desktop with no panel under them, and look the same in
 * either appearance (pixel for pixel). Blurred 4pt, the strongest bend on the Mac (A 67, λ 4.8,
 * w 12.5: the edge shows what lies 55pt in), lifted to 35.6 + 0.61·X with the colour raised 1.1
 * times; the top's outermost pixel +74 over a little gain (it clips over light backdrops), then
 * +19, +11, +8, +5, +3 inward; a side's outermost pixel 0.65·X. Its small capsules (24pt tall) are
 * the same glass with a thinner bevel (A 47, λ 2.15, w 4.6) and a 3.25pt blur.
 */
const control = {
  blur: 4,
  bend: { profile: exponential(67, 4.8, 12.5), turn: 1.4 },
  tone: { curve: [35.6, 0.61], gain: 1.1 },
  rim: rim(
    vertical(
      [-0.127, 73.6],
      [-0.066, -37.9],
      [19, 11, 8, 5, 3].map((add) => [0, add] as const),
    ),
  ),
} satisfies Material

/*
 * Menus (a context menu, the Apple menu) and Spotlight: blurred 12pt, a mild bend near straight in
 * d (D = 17.1·(1 − d/10.8)^1.29, fitted to the light menu's profile; the dark one's tone hides it).
 * Dark, the tone compresses and turns over: 33.3 + 0.992·X − 0.00233·X², brightest (139) at X ≈
 * 210, so a white backdrop reads darker than a light grey one, the colour 0.88 of the backdrop's.
 * Light, 145.4 + 0.486·X − 0.000213·X², the colour 0.6 of the backdrop's: lifted toward white and
 * flattened with the grey (0.58–0.68 over the muted checker and the colour wallpaper under
 * Spotlight and the context menu). A near-black hairline lies just outside (0.13·X dark, 0.83·X
 * light) and a shadow below (3 % above the top, 11–14 % below the bottom within 6pt); Spotlight's
 * shadow is deeper (half the backdrop at 128 dark, 28 % light).
 */
type Shadow = NonNullable<Outside['shadow']>
const menuOutside = (shadow: { light: Shadow; dark: Shadow }) => ({
  light: { hairline: 0.17, shadow: shadow.light },
  dark: { hairline: 0.87, shadow: shadow.dark },
})
const menu = {
  blur: 12,
  bend: { profile: { law: 'power', amplitude: 17.1, width: 10.8, power: 1.29 }, turn: 1.4 },
  tone: {
    light: { curve: [145.4, 0.486, -0.000213], gain: 0.6 },
    dark: { curve: [33.3, 0.992, -0.00233], gain: 0.88 },
  },
  rim: rim({
    light: vertical([0.211, 68.3], [0.123, 29.7]),
    dark: vertical([0.279, 75.5], [0.151, 33.1]),
  }),
} satisfies Material

/*
 * A control's glass (a button's, a capsule's, a stepper's): SwiftUI's `.glass` button and
 * `.glassEffect()` on macOS 27, read off the native A/B (scripts/native-ab) at 1x. Its tone fitted
 * over grey 128 and the picture at once: light 139.7 + 0.44·Y, the colour 0.87 of the backdrop's
 * (196 over 128); dark 76.9 + 0.473·Y (137 over 128, darker than a light backdrop). Light, a dark
 * line just outside its top and bottom (0.85·X); dark, none. Lit on top and bottom, the less the
 * lighter the glass there: its edge pixel mixed 0.177 toward black and 55.7 levels added light
 * (+21 over grey 128, +12 over the light picture's 240), 0.131 and 47.9 dark (+29, +22 over
 * 184), then +3 light and +7, +4 and +1 dark inward. In either a dark line just outside each side
 * (0.5·X), and a faint shadow below: 1% black out to 8pt (−1 level over grey 128, −2.5 over the
 * light picture), a shape shrunk inside its own so none shows above or beside it. The Dock's bend;
 * the stylesheet's 2pt blur.
 */
const below = { y: 10, blur: 4, spread: -2, opacity: 0.01 }
const button = {
  bend: { profile: { law: 'exp', ...dockLens }, turn: 1.4 },
  tone: {
    light: { curve: [139.7, 0.44], gain: 0.87 },
    dark: { curve: [76.9, 0.473], gain: 1 },
  },
  rim: rim({
    light: vertical([0.177, 55.7], [0, 0], [[0, 3]]),
    dark: vertical(
      [0.131, 47.9],
      [0, 0],
      [
        [0, 7],
        [0, 4],
        [0, 1],
      ],
    ),
  }),
  outside: {
    light: { lines: lines(1, 0.15, 0.5), shadow: below },
    dark: { lines: lines(1, 0, 0.5), shadow: below },
  },
  pointerLight: true,
} satisfies Material

/*
 * A toolbar's glass, its groups' and its search field's (macOS 27's window toolbar, read off the
 * native A/B): a button's bend, rim and shadow, its tone fitted over the band the toolbar lies on
 * (css/controls.css): light 118.6 + 0.524·X (235 → 241.7, 252 → 250.6), dark 44.1 + 0.805·X
 * (58 → 90.8, 80 → 108.5), a button's colour gain. The lines just outside it lighter than a
 * button's: AppKit takes as many levels off the band as off grey 128 (light 19 above and below,
 * 58 beside: 216 and 177 over 235), which a line laid over the band takes as 0.08 and 0.25 of it;
 * dark 0.64 beside (21 over 58).
 */
const toolbar = {
  ...button,
  tone: {
    light: { curve: [118.6, 0.524], gain: 0.9 },
    dark: { curve: [44.1, 0.805], gain: 1 },
  },
  outside: {
    light: { lines: lines(1, 0.08, 0.25), shadow: below },
    dark: { lines: lines(1, 0, 0.64), shadow: below },
  },
} satisfies Material

/*
 * A slider's thumb held (macOS 27's, read off the native A/B, scripts/native-ab, over grey 128 at
 * 1x, alike in either appearance): clear and unbent, the track seen through it as it is, a little
 * lighter (+8: the track's 117 reads 123, the face 137 to 145 near its top and bottom). Along its
 * top and bottom its outermost pixel a dark line (98 over the grey), the next about the grey
 * (128 on top, 126 and 122 below), then a highlight (169) falling through 148, 145, 142 to the
 * face; down its sides the line a pixel wide (61 over the track's 113, then 94 and 109; a little
 * lighter here, 0.34 of it, so that where its corner is read, 0.78 of the way down, it reads as
 * the native's continuous corner does: 106, 90, 120 light, 96, 80, 106 dark), no highlight, the
 * line holding its depth through the turn.
 */
const sliderLens = {
  tone: { curve: [8, 1], gain: 1 },
  rim: rim(
    turning(
      [
        [0.28, 0],
        [0.1, 0],
        [0, 33],
        [0, 12],
        [0, 9],
        [0, 6],
        [0, 4],
        [0, 2],
      ],
      [
        [0.34, 0],
        [0.14, 0],
        [0.02, 0],
      ],
      1,
      true,
    ),
  ),
} satisfies Material

/** The macOS materials (`macos.*`) besides the Dock's and a pane's. */
export const macos = {
  'macos.slider.lens': sliderLens,
  'macos.button': button,
  'macos.toolbar': toolbar,
  /*
   * A window's sidebar: SwiftUI's NavigationSplitView on macOS 27, read off the native A/B
   * (scripts/native-ab). All but opaque: over grey 128 light 198, dark 82; fitted over the picture
   * at a pane's 20pt blur, through those, light 153.5 + 0.348·Y with the colour 0.9 of the
   * backdrop's, dark 25.4 + 0.442·Y with 0.68 (residuals 0.8 and 0.4 levels). It lies flush with
   * the window: no rim, nothing bent at its edge.
   */
  'macos.sidebar': {
    blur: 20,
    tone: {
      light: { curve: [153.5, 0.348], gain: 0.9 },
      dark: { curve: [25.4, 0.442], gain: 0.68 },
    },
  },
  'macos.cc': control,
  'macos.cc.small': {
    ...control,
    blur: 3.25,
    bend: { profile: exponential(47, 2.15, 4.6), turn: 1.4 },
  },
  'macos.menu': {
    ...menu,
    outside: menuOutside({
      light: { y: 2, blur: 6, opacity: 0.18 },
      dark: { y: 2, blur: 6, opacity: 0.2 },
    }),
  },
  /*
   * A menu an app opens in its window (SwiftUI's `Menu` on macOS 27, read off the native A/B:
   * scripts/native-ab): the menu's glass with no hairline outside it, the window's grey running
   * straight into its rim, in either appearance. That rim is lit less than a menu's and only on
   * top and bottom: its outermost pixel, fitted over grey 128 and the picture (faces 203 and 237
   * light, 123 and 141 dark), light +20 and +12, dark +30 and +27; then light +4, +2, +1, dark +6,
   * +3, +2, +1; nothing down its sides. Its shadow is the menu's, measured live: the A/B's capture
   * shows none below it, nor below a sheet or an alert, so it is taken to leave out what a window
   * casts. Its blur read over a 32pt bar of the accent laid under it (NSMenu and SwiftUI's
   * `Menu` alike, measured once beside the A/B: docs/controls.md): σ 12 to 14.4 by channel and
   * appearance, the bar's middle showing 0.27 to 0.65 of the bar through it, where σ 12 showed
   * 11 to 42 % more; at 14, 3 and 4 % more dark, 9 and 29 % more light over grey and white (there
   * the native's bar reads lighter still, as if it were blurred in linear light).
   */
  'macos.menu.app': {
    ...menu,
    blur: 14,
    rim: rim({
      light: vertical(
        [0.233, 66.8],
        [0, 0],
        [
          [0, 4],
          [0, 2],
          [0, 1],
        ],
      ),
      dark: vertical(
        [0.114, 43.5],
        [0, 0],
        [
          [0, 6],
          [0, 3],
          [0, 2],
          [0, 1],
        ],
      ),
    }),
    outside: {
      light: { shadow: { y: 2, blur: 6, opacity: 0.18 } },
      dark: { shadow: { y: 2, blur: 6, opacity: 0.2 } },
    },
  },
  'macos.spotlight': {
    ...menu,
    outside: menuOutside({
      light: { y: 3, blur: 10, opacity: 0.42 },
      dark: { y: 3, blur: 10, opacity: 0.75 },
    }),
  },
  /*
   * An alert (SwiftUI's `.alert`), read off the native A/B (scripts/native-ab) over the window it
   * veils (css/controls.css), flat grey and the picture alike: light 148.6 + 0.422·Y, the colour
   * 0.94 of what lies behind; dark 46.9 + 0.629·Y, 1.04; over grey 128 veiled, 216 and 88. Its
   * blur is not read through the veil (any σ from 8pt fits as well): a pane's of its size, 20. Lit
   * on top and bottom as a button's glass is: light +19, +5, +2; dark +32, +5, +1. No bend shows
   * through that blur.
   */
  'macos.alert': {
    blur: 20,
    tone: {
      light: { curve: [148.6, 0.422], gain: 0.94 },
      dark: { curve: [46.9, 0.629], gain: 1.04 },
    },
    rim: rim({
      light: vertical(
        [0, 19],
        [0, 0],
        [
          [0, 5],
          [0, 2],
        ],
      ),
      dark: vertical(
        [0, 32],
        [0, 0],
        [
          [0, 5],
          [0, 1],
        ],
      ),
    }),
  },
  /*
   * A notification banner: close to a menu (blurred 10pt, 11 dark and 9 light measured; a bend
   * A 20, λ 7, w 15), its own tone, the colour 0.93 of the backdrop's dark and 0.77 light; dark, a
   * side's outermost pixel 0.42·X and a faint shadow below (3.5 %); light, a hairline (0.82·X) and
   * no shadow.
   */
  'macos.banner': {
    blur: 10,
    bend: { profile: exponential(20, 7, 15), turn: 1.4 },
    tone: {
      light: { curve: [145.4, 0.383, 0.000124], gain: 0.77 },
      dark: { curve: [36.2, 0.971, -0.00197], gain: 0.93 },
    },
    rim: rim({
      light: vertical([0.132, 48.8], [0, 0]),
      dark: vertical([0.165, 53.6], [0.58, 0]),
    }),
    outside: {
      light: { hairline: 0.18 },
      dark: { shadow: { y: 1, blur: 4, opacity: 0.1 } },
    },
  },
} satisfies Record<string, Material>
