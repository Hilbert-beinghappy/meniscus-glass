import { expect, type Locator, type Page } from '@playwright/test'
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
    probe(like: HTMLElement, material: MaterialId, images?: boolean): Promise<Signature>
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
 * What the glass carries and what a glass of `material` at its size carries; without `images`,
 * the maps and the sizes are set aside (a held control's maps are made for the size it is caught
 * at).
 */
export async function carried(
  glass: Locator,
  material: MaterialId,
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
          material as MaterialId,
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
