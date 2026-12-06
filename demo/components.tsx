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
  Card,
  ControlButton,
  ControlModule,
  ControlSlider,
  Dock,
  Folder,
  Glass,
  GlassPlatform,
  LockSheet,
  Menu,
  MenuItem,
  MenuSeparator,
  Notification,
  NotificationList,
  PageDots,
  Palette,
  Pill,
  Popover,
  Scrim,
  SearchField,
  Segmented,
  Sheet,
  Sidebar,
  SidebarItem,
  Slider,
  Stepper,
  TabBar,
  TextField,
  Toggle,
  Toolbar,
  Tooltip,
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
 *   theme=dark; backdrop=picture (default) | grey=<level> | rgb=<r,g,b>;
 *   closed=1: the scrims start closed.
 * What a component reports (a selection, a value) is written in `<output>`. `inspect` reads what a
 * glass carries: its filter as text (ids aside), its blur and what it draws
 * outside; `probe` lays a glass of a named material at the same size beside it, its light turned
 * to `light` if given, for comparing.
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
  async probe(like: HTMLElement, material: MaterialId, images = true, light?: number) {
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
    if (light !== undefined) glass.setLight(light)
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

function Panels() {
  const [sheet, setSheet] = useState(false)
  const [popover, setPopover] = useState(false)
  return (
    <div className="column">
      <Button onClick={() => setSheet(true)}>Open sheet</Button>
      <Button onClick={() => setPopover(true)}>Open popover</Button>
      {sheet && (
        <Sheet label="Sheet" className="sheet" onClose={() => setSheet(false)}>
          <h2>Sheet</h2>
          <p>A pane over the page.</p>
        </Sheet>
      )}
      {popover && (
        <Popover label="Popover" className="popover" onClose={() => setPopover(false)}>
          <p>A popover.</p>
        </Popover>
      )}
    </div>
  )
}

function Utilities() {
  const [open, setOpen] = useState(false)
  return (
    <div className="home">
      <Folder
        label="Utilities"
        open={open}
        onOpenChange={setOpen}
        preview={['calendar', 'timer', 'camera', 'mail'].map((name) => (
          <span key={name} className="mini" />
        ))}
      >
        {['Calendar', 'Clock', 'Camera', 'Mail'].map((name) => (
          <span key={name} className="app">
            {name}
          </span>
        ))}
      </Folder>
    </div>
  )
}

function Centre() {
  const [wifi, setWifi] = useState(false)
  const [focus, setFocus] = useState(false)
  const [brightness, setBrightness] = useState(0.5)
  return (
    <div className="centre">
      <ControlModule data-testid="module" className="module">
        Now Playing
      </ControlModule>
      <ControlButton label="Wi-Fi" on={wifi} onChange={setWifi}>
        <Icon name="wifi" size={24} />
      </ControlButton>
      <ControlButton kind="capsule" label="Focus" on={focus} onChange={setFocus}>
        <Icon name="moon" /> Focus
      </ControlButton>
      <ControlSlider label="Brightness" value={brightness} onChange={setBrightness}>
        <Icon name="sun" />
      </ControlSlider>
    </div>
  )
}

function Scrims() {
  const [open, setOpen] = useState(!query.has('closed'))
  return (
    <div className="column">
      <Button onClick={() => setOpen(true)}>Open scrims</Button>
      <Button onClick={() => setOpen(false)}>Close scrims</Button>
      <div className="grid">
        {(
          ['scrim.notifications', 'scrim.controls', 'scrim.folder', 'scrim.wallpaper'] as const
        ).map((role) => (
          <Scrim key={role} role={role} open={open} className="tile scrim" data-testid={role} />
        ))}
      </div>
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
  cards: () => (
    <div className="column">
      <Card data-testid="card" className="tile" />
      <Card role="card.flat" data-testid="flat" className="tile" />
      <Notification
        title="Messages from Ada"
        time="now"
        body="The glass arrived"
        icon={<Icon name="mail" />}
      />
    </div>
  ),
  notifications: () => (
    <NotificationList label="Notification Center" onClear={() => say('cleared')} className="nc">
      {['Mail', 'Messages', 'Calendar', 'Photos', 'Music', 'Weather'].flatMap((app, index) =>
        [0, 1].map((round) => (
          <Notification
            key={`${app}-${round}`}
            title={app}
            time={`${index * 2 + round + 1}m ago`}
            body={`Update ${round + 1} from ${app}`}
            icon={<Icon name="bell" />}
          />
        )),
      )}
    </NotificationList>
  ),
  panels: () => <Panels />,
  dock: () => (
    <Dock label="Dock" className="dock">
      {(['mail', 'music', 'calendar', 'photo'] as const).map((name) => (
        <button
          key={name}
          type="button"
          className="app"
          aria-label={{ mail: 'Mail', music: 'Music', calendar: 'Calendar', photo: 'Photos' }[name]}
        >
          <Icon name={name} size={28} />
        </button>
      ))}
    </Dock>
  ),
  folder: () => <Utilities />,
  controlcenter: () => <Centre />,
  locksheet: () => (
    <LockSheet label="Lock screen" className="lock" onUnlock={() => say('unlocked')}>
      <p className="clock">9:41</p>
    </LockSheet>
  ),
  scrims: () => <Scrims />,
  pills: () => (
    <div className="column">
      <Pill data-testid="pill" className="pill">
        Search
      </Pill>
      <PageDots count={4} current={1} label="Page 2 of 4" />
      <Tooltip text="Share this page">
        <Button kind="round" label="Share">
          <Icon name="share" />
        </Button>
      </Tooltip>
    </div>
  ),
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
