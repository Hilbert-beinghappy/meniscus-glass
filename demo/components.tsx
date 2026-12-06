import { useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import * as meniscus from '../src/index.js'
import {
  installGlassFilters,
  materials,
  roles,
  setGlassEnvironment,
  type MaterialId,
  type Platform,
  type Role,
} from '../src/index.js'
import { Glass, GlassPlatform, Segmented, Slider, Toggle } from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import './components.css'

/*
 * Each component alone over a known backdrop, for the component tests (tests/platform.spec.ts,
 * tests/components.spec.ts, tests/motion.spec.ts):
 *   case=<name>: the case below;
 *   platform=ios|macos: drawn under GlassPlatform; none, no provider (the default platform);
 *   theme=dark; backdrop=picture (default) | grey=<level> | rgb=<r,g,b>.
 * `inspect` reads what a glass carries: its filter as text (ids aside), its blur and what it draws
 * outside; `probe` lays a glass of a named material at the same size beside it, for comparing.
 */
const query = new URLSearchParams(location.search)
setGlassEnvironment({ theme: query.get('theme') === 'dark' ? 'dark' : 'light' })
installGlassFilters()

const grey = query.get('grey'),
  rgb = query.get('rgb')
if (grey !== null) document.body.style.background = `rgb(${grey} ${grey} ${grey})`
else if (rgb !== null) document.body.style.background = `rgb(${rgb.split(',').join(' ')})`
else document.body.classList.add('picture')

const inspect = {
  signature(element: HTMLElement, images = true) {
    const id = element.style.getPropertyValue('--refract').match(/#([^)]+)\)/)?.[1],
      text = (id && document.getElementById(id)?.innerHTML) || ''
    return {
      // Without its maps: how many pieces they come in, where they lie and how far they bend.
      filter: images
        ? text
        : text.replace(/<(feImage|feMergeNode) [^>]*><\/\1>/g, '').replace(/ scale="[^"]*"/g, ''),
      blur: element.style.getPropertyValue('--glass-blur'),
      outside: element.style.getPropertyValue('--glass-outside'),
    }
  },
  async probe(like: HTMLElement, material: MaterialId, images = true) {
    const box = like.getBoundingClientRect(),
      element = document.createElement('div'),
      root = document.documentElement,
      motion = root.dataset.motion
    element.dataset.glass = ''
    element.style.cssText = `position:fixed;visibility:hidden;left:${box.left}px;top:${box.top}px;width:${like.offsetWidth}px;height:${like.offsetHeight}px;border-radius:${getComputedStyle(like).borderTopLeftRadius}`
    document.body.append(element)
    // Bent at once, not risen in on its spring.
    root.dataset.motion = 'reduced'
    const glass = meniscus.attachGlass(element, { material })
    while (element.dataset.refracting !== 'true') await new Promise(requestAnimationFrame)
    if (motion === undefined) delete root.dataset.motion
    else root.dataset.motion = motion
    const read = inspect.signature(element, images)
    glass.dispose()
    element.remove()
    return read
  },
}
Object.assign(window, { meniscus, inspect })

const platform = query.get('platform') as Platform | null,
  other: Record<Platform, MaterialId> = { ios: 'macos.lens', macos: 'ios.lens' }

function Controls() {
  const [on, setOn] = useState(query.get('on') === 'true')
  const [other, setOther] = useState(false)
  const [view, setView] = useState('one')
  const [level, setLevel] = useState(40)
  return (
    <div className="column">
      <label className="row">
        Switch
        <Toggle label="Switch" checked={on} onChange={setOn} />
      </label>
      <label className="row">
        Override
        <Toggle label="Override switch" checked={other} onChange={setOther} material={otherThumb} />
      </label>
      <Segmented
        label="View"
        items={[
          { value: 'one', label: 'One' },
          { value: 'two', label: 'Two' },
          { value: 'three', label: 'Three' },
        ]}
        value={view}
        onChange={setView}
      />
      <Slider label="Level" value={level} min={0} max={100} onChange={setLevel} />
    </div>
  )
}
const otherThumb = other[platform ?? 'macos']

const cases: Record<string, () => ReactNode> = {
  roles: () => (
    <div className="grid">
      {(Object.keys(roles) as Role[]).map((role) => (
        <figure key={role}>
          <Glass role={role} className="tile" data-testid={role} />
          <figcaption>{role}</figcaption>
        </figure>
      ))}
    </div>
  ),
  override: () => (
    <div className="grid">
      <Glass role="card" material="ios.pill" className="tile" data-testid="named" />
      <Glass
        role="card"
        material={{ ...materials['ios.platter'], blur: 6 }}
        className="tile"
        data-testid="object"
      />
    </div>
  ),
  as: () => (
    <Glass
      as="nav"
      role="sidebar"
      ariaRole="navigation"
      aria-label="Places"
      id="places"
      className="tile"
    >
      Places
    </Glass>
  ),
  controls: () => <Controls />,
}

const content = cases[query.get('case') ?? 'roles']!()
createRoot(document.getElementById('root')!).render(
  platform ? <GlassPlatform value={platform}>{content}</GlassPlatform> : content,
)
