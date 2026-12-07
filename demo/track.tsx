import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import * as meniscus from '../src/index.js'
import { setGlassEnvironment, type MaterialId, type Platform } from '../src/index.js'
import { GlassPlatform, Slider } from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import { paintBackdrop } from './backdrops.js'

/*
 * One slider over a synthetic backdrop (backdrops.ts), for its glass track (tests/track.spec.ts):
 *   platform=ios|macos; theme=dark; value (0–100); x y w (the slider's place and width, pt);
 *   material=<id>: the thumb's and the track's glass instead of the platform's;
 *   bare=1: no fill and no thumb drawn, the track's glass alone;
 *   gpu=false, opaque=true, motion=normal (springs play; reduced unless asked).
 */
const query = new URLSearchParams(location.search),
  number = (name: string, fallback: number) => Number(query.get(name) ?? fallback)
setGlassEnvironment({
  theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  glassTint: 0.49,
  motion: query.get('motion') === 'reduced' ? 'reduced' : 'normal',
  ...(query.get('gpu') === 'false' && { gpuCompositing: false }),
  ...(query.get('opaque') === 'true' && { opaque: true }),
})
Object.assign(window, { meniscus })

const x = number('x', 100),
  y = number('y', 100),
  w = number('w', 300),
  platform = (query.get('platform') ?? 'macos') as Platform,
  material = (query.get('material') ?? undefined) as MaterialId | undefined
paintBackdrop(query, { x, y, w, h: 36 })
if (query.get('bare') === '1') document.body.classList.add('bare')

const element = document.getElementById('root')!
Object.assign(element.style, { left: `${x}px`, top: `${y}px`, width: `${w}px` })

function Track() {
  const [value, setValue] = useState(number('value', 50))
  return (
    <GlassPlatform value={platform}>
      <div style={{ display: 'flex', width: `${w}px` }}>
        <Slider
          label="Level"
          value={value}
          min={0}
          max={100}
          onChange={setValue}
          material={material}
        />
      </div>
    </GlassPlatform>
  )
}
const root = createRoot(element)
root.render(<Track />)
Object.assign(window, { unmount: () => root.unmount() })
