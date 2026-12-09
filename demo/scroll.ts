import '../css/glass.css'
import {
  attachGlass,
  materials,
  setGlassEnvironment,
  type Material,
  type MaterialId,
} from '../src/index.js'

/*
 * Content scrolling under one glass, for what the glass costs a frame (tests/frames.spec.ts):
 *   material=<id> at x, y, w, h with its corner r (none: the page alone);
 *   bare=1: that material's blur and tone alone, neither bent nor lit;
 *   gpu=false: as a machine without GPU compositing is given it.
 */
const query = new URLSearchParams(location.search),
  number = (name: string, fallback: number) => Number(query.get(name) ?? fallback)
setGlassEnvironment({
  theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  motion: 'reduced',
  gpuCompositing: query.get('gpu') !== 'false',
})
const colours = ['#e9e4da', '#d7e6ff', '#ffe1c7', '#d9f2dc', '#f3d6ee']
document.getElementById('log')!.append(
  ...Array.from({ length: 120 }, (_, index) => {
    const line = document.createElement('p')
    line.textContent = `${index}: Liquid glass bends what lies beneath it as it scrolls by — 0123456789`
    line.style.background = colours[index % colours.length]!
    return line
  }),
)
const id = query.get('material') ?? 'none'
if (id !== 'none') {
  const element = document.createElement('div'),
    material: Material = materials[id as MaterialId]
  element.dataset.glass = id
  element.style.cssText = `left:${number('x', 8)}px;top:${number('y', 8)}px;width:${number('w', 260)}px;height:${number('h', 624)}px;border-radius:${number('r', 10)}px`
  document.body.append(element)
  attachGlass(element, {
    material: query.has('bare') ? { blur: material.blur, tone: material.tone } : material,
  })
}
