import { expect, type Browser, type Locator, type Page } from '@playwright/test'
import type { Material } from '../src/material.js'
import type { MaterialId } from '../src/materials.js'
import { roles, type Platform, type Role } from '../src/roles.js'

/*
 * Reading what a component draws (demo/components.tsx): a pixel as the screen shows it, and the
 * material a glass carries, as its filter written out, its blur and what it draws outside its
 * shape, against a glass of the named material laid at the same size.
 */
export interface Signature {
  filter: string
  blur: string
  outside: string
}
type Inspect = {
  inspect: {
    signature(element: HTMLElement, images?: boolean): Signature
    probe(like: HTMLElement, material: MaterialId | Material, images?: boolean): Promise<Signature>
  }
}

/** The page's pixel at (x, y), as 8-bit sRGB. */
export async function pixel(page: Page, x: number, y: number) {
  const png = await page.screenshot({ clip: { x, y, width: 1, height: 1 }, scale: 'device' })
  const data = await page.evaluate(
    async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const canvas = new OffscreenCanvas(1, 1),
        context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      return [...context.getImageData(0, 0, 1, 1).data]
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )
  return data.slice(0, 3)
}

/**
 * Holds the page's main thread `busy` ms each frame, as a runner that composites slower than 30
 * frames a second does (CI's software compositing under a large filter): its frames then come at
 * least that far apart.
 */
export const slowFrames = (page: Page, busy: number) =>
  page.evaluate((busy) => {
    const spin = () => {
      const until = performance.now() + busy
      while (performance.now() < until);
      requestAnimationFrame(spin)
    }
    requestAnimationFrame(spin)
  }, busy)

/** Opens a case of the components page. */
export async function open(
  page: Page,
  name: string,
  options: { platform?: Platform; theme?: 'light' | 'dark'; extra?: string } = {},
) {
  const parameters = new URLSearchParams({ case: name, theme: options.theme ?? 'light' })
  if (options.platform) parameters.set('platform', options.platform)
  await page.goto(`/components.html?${parameters}${options.extra ? `&${options.extra}` : ''}`)
}

/**
 * What the glass carries and what a glass of `material` (an id, or a material itself) at its size
 * carries; without `images`,
 * the maps and the sizes are set aside (a held control's maps are made for the size it is caught
 * at).
 */
export async function carried(
  glass: Locator,
  material: MaterialId | Material,
  { images = true, settle = 900 } = {},
) {
  await expect(glass).toHaveAttribute('data-refracting', 'true', { timeout: 5000 })
  // Its own bend has risen in on its spring.
  await glass.page().waitForTimeout(settle)
  return glass.evaluate(
    async (element, [material, images]) => {
      const { inspect } = window as unknown as Inspect
      return {
        shown: inspect.signature(element as HTMLElement, images as boolean),
        meant: await inspect.probe(
          element as HTMLElement,
          material as MaterialId | Material,
          images as boolean,
        ),
      }
    },
    [material, images] as const,
  )
}

/** The element is the role's glass on the platform, or plain where the role has none there. */
export async function expectRole(
  glass: Locator,
  role: Role,
  platform: Platform,
  evidence?: Record<string, unknown>,
  settle = 900,
) {
  const material = roles[role][platform]
  await expect(glass).toHaveAttribute('data-role', role)
  if (!material) {
    const plain = await glass.evaluate((element) => ({
      glass: element.hasAttribute('data-glass'),
      refract: (element as HTMLElement).style.getPropertyValue('--refract'),
      backdrop: getComputedStyle(element).backdropFilter,
    }))
    if (evidence) evidence[`${platform}/${role}`] = { material: null, ...plain }
    expect(plain, `${role} on ${platform} is plain`).toEqual({
      glass: false,
      refract: '',
      backdrop: 'none',
    })
    return
  }
  const { shown, meant } = await carried(glass, material, { settle })
  if (evidence)
    evidence[`${platform}/${role}`] = {
      material,
      blur: shown.blur,
      outside: shown.outside,
      same: shown.filter === meant.filter,
    }
  expect(shown, `${role} on ${platform} carries ${material}`).toEqual(meant)
}

// What a Chromium trace of `run` shows on the page's main thread: its layouts and style updates,
// and those of them made from within a script (forced).
export async function traced(browser: Browser, page: Page, run: () => Promise<unknown>) {
  await browser.startTracing(page, {
    categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline'],
  })
  const result = await run()
  type Event = { name: string; ph: string; ts: number; dur?: number; pid: number; tid: number }
  const events = (JSON.parse((await browser.stopTracing()).toString()) as { traceEvents: Event[] })
    .traceEvents
  const frame = events.find((event) => event.name === 'FireAnimationFrame')!
  const main = events.filter(
    (event) => event.pid === frame.pid && event.tid === frame.tid && event.ph === 'X',
  )
  const scripts = main.filter((event) =>
    ['FireAnimationFrame', 'FunctionCall', 'RunMicrotasks', 'EventDispatch', 'TimerFire'].includes(
      event.name,
    ),
  )
  const count = (name: string) => {
    const all = main.filter((event) => event.name === name)
    return {
      all: all.length,
      forced: all.filter((event) =>
        scripts.some(
          (script) => event.ts >= script.ts && event.ts + event.dur! <= script.ts + script.dur!,
        ),
      ).length,
    }
  }
  return { result, layout: count('Layout'), style: count('UpdateLayoutTree') }
}
