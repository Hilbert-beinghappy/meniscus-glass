import '../css/glass.css'
import { attachGlass, setGlassEnvironment, type AttachOptions } from '../src/index.js'

/*
 * Every combination of the original options over one picture, for comparing the glass before and
 * after a change to the engine (tests/golden.spec.ts): `theme`, `tint` and `space` (a display
 * colour space, as Chromium writes one) set the environment.
 */
const query = new URLSearchParams(location.search)
setGlassEnvironment({
  theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  glassTint: Number(query.get('tint') ?? 0.49),
  motion: 'reduced',
  ...(query.has('space') ? { displayColorSpace: query.get('space')! } : {}),
})
document.getElementById('picture')!.append(
  ...Array.from({ length: 24 }, () => {
    const line = document.createElement('p')
    line.textContent = 'Liquid glass bends what lies beneath it — 0123456789 ||| ///'
    return line
  }),
)

const pieces: [AttachOptions, string, number, number, number, number, number][] = [
  [{ lens: 'pane' }, 'regular', 20, 50, 200, 80, 24],
  [{ lens: 'pane' }, 'regular', 240, 50, 28, 28, 14],
  [{ lens: 'pane' }, 'regular', 290, 50, 48, 48, 12],
  [{ lens: 'pane', dockRim: true }, 'regular', 360, 50, 40, 40, 20],
  [{ lens: 'pane', sized: true }, 'regular', 420, 50, 150, 60, 16],
  [{ lens: 'pane', sized: true }, 'regular', 20, 160, 260, 240, 20],
  [{ lens: 'lens' }, 'lens', 300, 160, 64, 32, 16],
  [{ lens: 'slider' }, 'lens', 380, 160, 40, 24, 12],
  [{ lens: 'lens', dynamic: true }, 'lens', 440, 160, 56, 28, 14],
  [{ lens: 'pane', sized: true }, 'sheet', 300, 240, 300, 150, 28],
]
for (const [options, tier, x, y, width, height, radius] of pieces) {
  const element = document.createElement('div')
  element.dataset.glass = ''
  element.style.cssText = `left:${x}px;top:${y}px;width:${width}px;height:${height}px;border-radius:${radius}px;backdrop-filter:var(--glass-${tier})`
  document.body.append(element)
  const glass = attachGlass(element, options)
  if (options.dynamic) glass.setStrength(1)
}
