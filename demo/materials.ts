import '../css/glass.css'
import * as meniscus from '../src/index.js'
import { attachGlass, materials, setGlassEnvironment, type MaterialId } from '../src/index.js'
import { paintBackdrop } from './backdrops.js'

/*
 * Materials over synthetic backdrops (backdrops.ts), for measuring them (tests/materials.spec.ts):
 *   material=<id> w h r (x y): one glass of that material, its corner r;
 *   dynamic=1: a glass that turns to glass only as it is pressed (Glass.setStrength);
 *   light=<degrees>: the rim's light turned to it (Glass.setLight);
 *   tint=<0–1>: the system's Clear ↔ Tinted slider;
 *   blur=<pt>: the material's blur set to it (to read its lens apart from its blur);
 *   scene=gallery: every iOS material over the picture (platform=macos: the Mac's).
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

paintBackdrop(query, { x, y, w, h })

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
