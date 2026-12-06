import { dockColour } from './dock.js'

export interface FrostOptions {
  /** The blur, in the picture's own pixels (the glass's blur in CSS pixels over its drawn scale). */
  radius: number
  /** Whether the picture is tiled: what lies past its edges is then itself again. */
  tile: boolean
  /** A colour laid over it before the glass takes its colour, as `[r, g, b, alpha]` (0–255, 0–1). */
  wash: readonly [number, number, number, number]
  theme: 'light' | 'dark'
  /** The system's Clear ↔ Tinted slider (environment.ts). */
  tint: number
}

/*
 * Content under glass that does not move (a conversation's backdrop) need not filter its backdrop
 * at all: the picture is blurred once, as the glass blurs it, in the Dock's colour, and each piece
 * of frost shows that copy laid out on the window as the picture is (`background-attachment:
 * fixed`), so a long list costs no more than a short one.
 *
 * The picture blurred by `radius` of its own pixels and its colour raised as the glass raises it,
 * made smaller first as far as the blur allows (what it removes is finer than any pixel it drops).
 */
export async function frostPicture(image: HTMLImageElement, options: FrostOptions) {
  const { radius } = options
  const reduce = Math.max(1, Math.floor(radius / 4)),
    width = Math.max(1, Math.round(image.naturalWidth / reduce)),
    height = Math.max(1, Math.round(image.naturalHeight / reduce))
  // What lies past its edges, for the blur to reach: itself again when tiled, else its edges'
  // colour (a stretched copy under it).
  const margin = Math.ceil((3 * radius) / reduce),
    around = new OffscreenCanvas(width + 2 * margin, height + 2 * margin),
    drawing = around.getContext('2d')!
  drawing.imageSmoothingQuality = 'high'
  if (options.tile)
    for (const dx of [-width, 0, width])
      for (const dy of [-height, 0, height])
        drawing.drawImage(image, margin + dx, margin + dy, width, height)
  else {
    drawing.drawImage(image, 0, 0, around.width, around.height)
    drawing.drawImage(image, margin, margin, width, height)
  }
  const [r, g, b, a] = options.wash
  drawing.fillStyle = `rgb(${r} ${g} ${b} / ${a})`
  drawing.fillRect(0, 0, around.width, around.height)
  const canvas = new OffscreenCanvas(width, height),
    context = canvas.getContext('2d')!
  context.filter = `blur(${radius / reduce}px)`
  context.drawImage(around, -margin, -margin)
  // The Dock's colour of the theme (dock.ts), as the glass's filter gives it.
  const pixels = context.getImageData(0, 0, width, height),
    data = pixels.data,
    colour = dockColour(options.theme, options.tint)
  for (let k = 0; k < data.length; k += 4) {
    const [red, green, blue] = colour(data[k]!, data[k + 1]!, data[k + 2]!)
    data[k] = red!
    data[k + 1] = green!
    data[k + 2] = blue!
  }
  context.putImageData(pixels, 0, 0)
  return canvas.convertToBlob({ type: 'image/png' })
}
