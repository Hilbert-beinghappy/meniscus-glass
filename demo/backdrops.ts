/*
 * Synthetic backdrops for measuring glass, drawn at the device's own pixels so that each holds
 * exactly the level meant, placed by the glass `x, y, w, h` (pt) they lie under:
 *   backdrop=flat&grey=<level> | colour&rgb=<r,g,b> | ramp&base=<level>&slope=<levels per pt>
 *     (rising downward from the glass's top edge; axis=x rises rightward from its left edge) |
 *     step&low&high (a vertical edge through the glass's middle) | bars | picture |
 *     track&height&low&high (a band `height` pt tall at `high`, centred on the glass, across the
 *     page, over `low`).
 * The canvas covers `page` (pt): 1100 × 720 unless the page is another size (the iOS A/B's phone).
 */
type Page = { width: number; height: number }

function paint(page: Page, level: (px: number, py: number) => [number, number, number]) {
  const canvas = document.createElement('canvas'),
    scale = devicePixelRatio
  canvas.width = page.width * scale
  canvas.height = page.height * scale
  const context = canvas.getContext('2d')!,
    image = context.createImageData(canvas.width, canvas.height)
  for (let j = 0; j < canvas.height; j++)
    for (let i = 0; i < canvas.width; i++) {
      const [red, green, blue] = level((i + 0.5) / scale, (j + 0.5) / scale),
        k = (j * canvas.width + i) * 4
      image.data.set([red, green, blue, 255], k)
    }
  context.putImageData(image, 0, 0)
  document.body.prepend(canvas)
}

export function paintBackdrop(
  query: URLSearchParams,
  { x, y, w, h }: { x: number; y: number; w: number; h: number },
  page: Page = { width: 1100, height: 720 },
) {
  const number = (name: string, fallback: number) => Number(query.get(name) ?? fallback)
  const backdrop = query.get('backdrop') ?? 'flat'
  if (backdrop === 'flat') {
    const grey = number('grey', 128)
    document.body.style.background = `rgb(${grey} ${grey} ${grey})`
  } else if (backdrop === 'colour') {
    document.body.style.background = `rgb(${query.get('rgb')!.split(',').join(' ')})`
  } else if (backdrop === 'ramp') {
    const base = number('base', 30),
      slope = number('slope', 3),
      across = query.get('axis') === 'x'
    paint(page, (px, py) => {
      const level = Math.round(
        Math.min(255, Math.max(0, base + slope * Math.max(0, across ? px - x : py - y))),
      )
      return [level, level, level]
    })
  } else if (backdrop === 'step') {
    const low = number('low', 60),
      high = number('high', 180)
    paint(page, (px) => {
      const level = px < x + w / 2 ? low : high
      return [level, level, level]
    })
  } else if (backdrop === 'track') {
    const low = number('low', 40),
      high = number('high', 200),
      half = number('height', 32) / 2
    paint(page, (_, py) => {
      const level = Math.abs(py - (y + h / 2)) < half ? high : low
      return [level, level, level]
    })
  } else if (backdrop === 'bars') {
    const bars: [number, number, number][] = [
      [255, 255, 255],
      [20, 20, 20],
      [230, 40, 40],
      [40, 200, 60],
      [50, 90, 240],
      [250, 220, 40],
    ]
    paint(page, (px) => bars[Math.floor(px / 8) % bars.length]!)
  } else {
    paint(page, (px, py) => {
      const stripe = (px + py) % 18 < 2 ? 0.88 : 1,
        warm = Math.exp(-(((px - 300) / 260) ** 2) - ((py - 420) / 200) ** 2),
        cool = Math.exp(-(((px - 860) / 220) ** 2) - ((py - 260) / 180) ** 2),
        line = py % 22 < 1.2 ? 0.75 : 1
      return [
        242 * stripe * line - 40 * cool + 10 * warm,
        239 * stripe * line - 60 * warm - 20 * cool,
        233 * stripe * line - 160 * warm + 20 * cool,
      ]
    })
  }
}
