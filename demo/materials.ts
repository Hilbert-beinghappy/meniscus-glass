import '../css/glass.css'
import * as meniscus from '../src/index.js'
import { attachGlass, materials, setGlassEnvironment, type MaterialId } from '../src/index.js'

/*
 * Materials over synthetic backdrops, for measuring them (tests/materials.spec.ts):
 *   material=<id> w h r (x y): one glass of that material, its corner r;
 *   backdrop=flat&grey=<level> | colour&rgb=<r,g,b> | ramp&base=<level>&slope=<levels per pt>
 *     (rising downward from the glass's top edge; axis=x rises rightward from its left edge) |
 *     step&low&high (a vertical edge through the glass's middle) | bars | picture |
 *     track&height&low&high (a band `height` pt tall at `high`, centred on the glass, across the
 *     page, over `low`);
 *   dynamic=1: a glass that turns to glass only as it is pressed (Glass.setStrength);
 *   light=<degrees>: the rim's light turned to it (Glass.setLight);
 *   tint=<0–1>: the system's Clear ↔ Tinted slider;
 *   blur=<pt>: the material's blur set to it (to read its lens apart from its blur);
 *   scene=gallery: every iOS material over the picture (platform=macos: the Mac's).
 * The backdrop is drawn at the device's own pixels, so each holds exactly the level meant.
 */
const query = new URLSearchParams(location.search),
  number = (name: string, fallback: number) => Number(query.get(name) ?? fallback)
setGlassEnvironment({
  theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  glassTint: number('tint', 0.49),
  motion: 'reduced',
})
Object.assign(window, { meniscus })

const x = number('x', 100),
  y = number('y', 100),
  w = number('w', 200),
  h = number('h', 80),
  r = number('r', 20)

function paint(level: (px: number, py: number) => [number, number, number]) {
  const canvas = document.createElement('canvas'),
    scale = devicePixelRatio
  canvas.width = 1100 * scale
  canvas.height = 720 * scale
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
  paint((px, py) => {
    const level = Math.round(
      Math.min(255, Math.max(0, base + slope * Math.max(0, across ? px - x : py - y))),
    )
    return [level, level, level]
  })
} else if (backdrop === 'step') {
  const low = number('low', 60),
    high = number('high', 180)
  paint((px) => {
    const level = px < x + w / 2 ? low : high
    return [level, level, level]
  })
} else if (backdrop === 'track') {
  const low = number('low', 40),
    high = number('high', 200),
    half = number('height', 32) / 2
  paint((_, py) => {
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
  paint((px) => bars[Math.floor(px / 8) % bars.length]!)
} else {
  paint((px, py) => {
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

function place(material: MaterialId, left: number, top: number, width: number, height: number) {
  const element = document.createElement('div')
  element.dataset.glass = material
  element.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px;border-radius:${Math.min(r, width / 2, height / 2)}px`
  document.body.append(element)
  return attachGlass(element, {
    material: query.has('blur') ? { ...materials[material], blur: number('blur', 0) } : material,
    dynamic: query.has('dynamic'),
  })
}

if (query.get('scene') === 'gallery') {
  const platform = query.get('platform') ?? 'ios',
    ids = Object.keys(materials).filter((id) => id.startsWith(`${platform}.`)) as MaterialId[]
  ids.forEach((id, index) => {
    const left = 40 + (index % 5) * 210,
      top = 40 + Math.floor(index / 5) * 170
    const label = document.createElement('label')
    label.textContent = id
    label.style.cssText = `left:${left}px;top:${top + 126}px`
    document.body.append(label)
    const scrim = id.startsWith('ios.scrim.')
    place(id, left, top, 180, scrim ? 110 : id === 'ios.pill' ? 40 : 110)
  })
} else {
  const glass = place(query.get('material') as MaterialId, x, y, w, h)
  if (query.has('light')) glass.setLight(number('light', 0))
  Object.assign(window, { glass })
}
