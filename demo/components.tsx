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
import {
  Button,
  ButtonGroup,
  Glass,
  GlassPlatform,
  Menu,
  MenuItem,
  MenuSeparator,
  Palette,
  SearchField,
  Segmented,
  Sidebar,
  SidebarItem,
  Slider,
  Stepper,
  TabBar,
  TextField,
  Toggle,
  Toolbar,
} from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import './components.css'
import { Icon } from './icons.js'

/*
 * Each component alone over a known backdrop, for the component tests (tests/platform.spec.ts,
 * tests/components.spec.ts, tests/motion.spec.ts):
 *   case=<name>: the case below;
 *   platform=ios|macos: drawn under GlassPlatform; none, no provider (the default platform);
 *   theme=dark; backdrop=picture (default) | grey=<level> | rgb=<r,g,b>.
 * What a component reports (a selection, a value) is written in `<output>`. `inspect` reads what a
 * glass carries: its filter as text (ids aside), its blur and what it draws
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

const say = (text: string) => {
  document.querySelector('output')!.textContent = text
}

function Stepping() {
  const [copies, setCopies] = useState(2)
  return (
    <Stepper
      label="Copies"
      value={copies}
      min={0}
      max={3}
      onChange={(value) => {
        setCopies(value)
        say(String(value))
      }}
    />
  )
}

function Fields() {
  const [name, setName] = useState('')
  const [search, setSearch] = useState('')
  return (
    <div className="column">
      <TextField
        label="Name"
        value={name}
        placeholder="Name"
        onChange={(value) => {
          setName(value)
          say(`name:${value}`)
        }}
      />
      <SearchField
        label="Search"
        value={search}
        placeholder="Search"
        onChange={(value) => {
          setSearch(value)
          say(`search:${value}`)
        }}
      />
      <TextField label="Locked" value="read only" onChange={() => {}} disabled />
    </div>
  )
}

function Tabs() {
  const [tab, setTab] = useState('home')
  return (
    <TabBar
      label="Sections"
      items={[
        { value: 'home', label: 'Home', icon: <Icon name="house" /> },
        { value: 'browse', label: 'Browse', icon: <Icon name="grid" /> },
        { value: 'profile', label: 'Profile', icon: <Icon name="person" /> },
        { value: 'search', label: 'Search', icon: <Icon name="search" /> },
      ]}
      value={tab}
      onChange={(value) => {
        setTab(value)
        say(value)
      }}
    />
  )
}

function Places() {
  const [place, setPlace] = useState('home')
  return (
    <Sidebar label="Places" className="side">
      {['home', 'documents', 'photos'].map((name) => (
        <SidebarItem key={name} selected={place === name} onClick={() => setPlace(name)}>
          {name[0]!.toUpperCase() + name.slice(1)}
        </SidebarItem>
      ))}
    </Sidebar>
  )
}

function Menus() {
  const [open, setOpen] = useState(false)
  return (
    <div className="column">
      <Button onClick={() => setOpen(true)}>Open menu</Button>
      {open && (
        <Menu label="Edit" className="menu" onClose={() => setOpen(false)}>
          <MenuItem onSelect={() => say('copy')}>Copy</MenuItem>
          <MenuItem onSelect={() => say('paste')} disabled>
            Paste
          </MenuItem>
          <MenuSeparator />
          <MenuItem onSelect={() => say('delete')}>Delete</MenuItem>
        </Menu>
      )}
    </div>
  )
}

const apps = ['Calendar', 'Calculator', 'Camera', 'Contacts', 'Clock']
function Spotlight() {
  const [text, setText] = useState('')
  return (
    <Palette
      label="Spotlight"
      placeholder="Spotlight Search"
      query={text}
      onQuery={(value) => {
        setText(value)
        say(`query:${value}`)
      }}
      results={apps
        .filter((app) => app.toLowerCase().includes(text.toLowerCase()))
        .map((app) => ({ id: app.toLowerCase(), label: app, detail: 'Application' }))}
      onSelect={(id) => say(`open:${id}`)}
      className="palette"
    />
  )
}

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
  buttons: () => (
    <div className="column">
      <div className="row">
        <Button kind="round" label="Add" onClick={() => say('add')}>
          <Icon name="plus" />
        </Button>
        <Button kind="round" role="control.round" label="Torch" onClick={() => say('torch')}>
          <Icon name="torch" />
        </Button>
        <Button onClick={() => say('capsule')}>Capsule</Button>
      </div>
      <div className="row">
        <Button selected onClick={() => say('selected')}>
          Selected
        </Button>
        <Button disabled onClick={() => say('disabled')}>
          Disabled
        </Button>
        <Button kind="toolbar" label="Share" selected>
          <Icon name="share" />
        </Button>
      </div>
      <ButtonGroup label="Navigation">
        <Button kind="toolbar" label="Back" onClick={() => say('back')}>
          <Icon name="back" />
        </Button>
        <Button kind="toolbar" label="Forward" selected>
          <Icon name="forward" />
        </Button>
      </ButtonGroup>
    </div>
  ),
  toolbar: () => (
    <Toolbar label="Editing">
      <ButtonGroup label="History">
        <Button kind="toolbar" label="Back">
          <Icon name="back" />
        </Button>
        <Button kind="toolbar" label="Forward" disabled>
          <Icon name="forward" />
        </Button>
      </ButtonGroup>
      <Button kind="toolbar" label="Share">
        <Icon name="share" />
      </Button>
      <Button kind="toolbar" label="Star">
        <Icon name="star" />
      </Button>
    </Toolbar>
  ),
  stepper: () => <Stepping />,
  fields: () => <Fields />,
  tabbar: () => <Tabs />,
  sidebar: () => <Places />,
  menu: () => <Menus />,
  palette: () => <Spotlight />,
}

const content = (
  <>
    {cases[query.get('case') ?? 'roles']!()}
    <output data-testid="log" />
  </>
)
createRoot(document.getElementById('root')!).render(
  platform ? <GlassPlatform value={platform}>{content}</GlassPlatform> : content,
)
