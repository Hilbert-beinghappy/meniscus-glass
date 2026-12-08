import { useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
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
  Banner,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  ControlButton,
  ControlModule,
  ControlSlider,
  Disclosure,
  Dock,
  EmptyState,
  Folder,
  Glass,
  GlassPlatform,
  LockSheet,
  Menu,
  MenuGroup,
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
  Select,
  SettingsGroup,
  SettingsRow,
  Sheet,
  SheetBody,
  SheetFooter,
  SheetHeader,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Slider,
  Splitter,
  Stepper,
  TabBar,
  TextArea,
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
        aria-label="Name"
        value={name}
        placeholder="Name"
        onChange={(event) => {
          setName(event.target.value)
          say(`name:${event.target.value}`)
        }}
      />
      <SearchField
        aria-label="Search"
        value={search}
        placeholder="Search"
        onChange={(event) => {
          setSearch(event.target.value)
          say(`search:${event.target.value}`)
        }}
      />
      <TextField aria-label="Locked" defaultValue="read only" disabled />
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
  const row = (name: string, title?: string) => (
    <SidebarItem
      key={name}
      selected={place === name}
      onClick={() => setPlace(name)}
      title={title}
      ref={name === 'home' ? (node) => node?.setAttribute('data-ref', 'row') : undefined}
    >
      {name[0]!.toUpperCase() + name.slice(1)}
    </SidebarItem>
  )
  return (
    <Sidebar label="Places" className="side">
      <SidebarGroup label="Favourites">
        {row('home', 'Your home folder')}
        {row('documents')}
        {row('photos')}
      </SidebarGroup>
      <SidebarGroup label="Locations" collapsible>
        {row('desktop')}
        {row('downloads')}
      </SidebarGroup>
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
      <Button onClick={() => say('behind')}>Behind</Button>
      {sheet && (
        <Sheet
          label="Sheet"
          className="sheet"
          material={(query.get('sheet') as MaterialId | null) ?? undefined}
          onClose={() => {
            setSheet(false)
            say('sheet closed')
          }}
        >
          <h2>Sheet</h2>
          <p>A pane over the page.</p>
          <Button>Done</Button>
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

function Variants() {
  return (
    <div className="column">
      <div className="row">
        <Button variant="primary" onClick={() => say('primary')}>
          Save
        </Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="plain">Learn more</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="row">
        <Button size="small">Small</Button>
        <Button size="regular">Regular</Button>
        <Button size="large">Large</Button>
      </div>
      <div className="row">
        <Button loading onClick={() => say('loading')}>
          Saving
        </Button>
        <Button aria-pressed>Pinned</Button>
        <Button
          kind="toolbar"
          aria-label="Bold"
          aria-pressed
          className="mine"
          data-testid="bold"
          ref={(node) => node?.setAttribute('data-ref', 'button')}
        >
          <Icon name="star" />
        </Button>
      </div>
      <div className="narrow" data-testid="narrow">
        <Button data-testid="long">A label far too long to sit on one line in here</Button>
      </div>
    </div>
  )
}

function Inputs() {
  const title = useRef<HTMLInputElement>(null)
  const [read, setRead] = useState('')
  return (
    <div className="column">
      <TextField
        ref={title}
        aria-label="Title"
        placeholder="Untitled"
        autoFocus
        className="mine"
        onKeyDown={(event) => {
          if (event.key === 'Enter') say(`enter:${event.currentTarget.value}`)
        }}
      />
      <Button onClick={() => setRead(title.current!.value)}>Read</Button>
      <span data-testid="read">{read}</span>
      <TextArea
        role="field"
        aria-label="Message"
        placeholder="Message"
        className="composer"
        start={
          <Button kind="round" aria-label="Attach" onClick={() => say('attach')}>
            <Icon name="plus" />
          </Button>
        }
        end={
          <Button kind="round" aria-label="Send">
            <Icon name="share" />
          </Button>
        }
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
          event.preventDefault()
          say(`send:${event.currentTarget.value}`)
        }}
      />
    </div>
  )
}

function Choices() {
  const [model, setModel] = useState('fast')
  return (
    <div className="column">
      <Select
        aria-label="Model"
        className="mine"
        value={model}
        onChange={(event) => {
          setModel(event.target.value)
          say(`model:${event.target.value}`)
        }}
      >
        <option value="fast">Fast</option>
        <option value="deep">Deep</option>
        <option value="mini">Mini</option>
      </Select>
      <Select aria-label="Locked" className="locked" disabled defaultValue="a">
        <option value="a">Alpha</option>
      </Select>
    </div>
  )
}

function RichMenu() {
  const [open, setOpen] = useState(false)
  const [character, setCharacter] = useState('yuki')
  const choose = (name: string) => () => {
    setCharacter(name)
    say(`character:${name}`)
  }
  return (
    <div className="column">
      <Button onClick={() => setOpen(true)}>Characters</Button>
      {open && (
        <Menu label="Characters" className="menu" data-testid="rich" onClose={() => setOpen(false)}>
          <MenuGroup label="Characters">
            {[
              ['yuki', 'Yuki', 'Online'],
              ['alma', 'Alma', 'Away'],
            ].map(([id, name, status]) => (
              <MenuItem
                key={id}
                type="radio"
                checked={character === id}
                icon={<Icon name="person" />}
                detail={status}
                onSelect={choose(id!)}
              >
                {name}
              </MenuItem>
            ))}
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup label="Actions">
            <MenuItem icon={<Icon name="plus" />} shortcut="⌘N" onSelect={() => say('new')}>
              New character
            </MenuItem>
            <MenuItem disabled onSelect={() => say('deploy')}>
              Deploy
            </MenuItem>
            <MenuItem onSelect={() => say('about')}>About</MenuItem>
          </MenuGroup>
        </Menu>
      )}
    </div>
  )
}

const commands = [
  ...Array.from({ length: 4 }, (_, k) => ({
    id: `message-${k}`,
    label: `Message ${k}`,
    detail: 'Yesterday',
    group: 'Messages',
    icon: <Icon name="mail" />,
    shortcut: '↩',
  })),
  ...Array.from({ length: 16 }, (_, k) => ({
    id: `command-${k}`,
    label: `Command ${k}`,
    detail: 'Command',
    group: 'Commands',
    icon: <Icon name="gear" />,
    shortcut: '↩',
  })),
]
function Commands() {
  const [text, setText] = useState('')
  return (
    <Palette
      modal
      label="Commands"
      placeholder="Search"
      query={text}
      onQuery={setText}
      results={commands.filter((command) =>
        command.label.toLowerCase().includes(text.toLowerCase()),
      )}
      empty="No results"
      onSelect={(id, event) => say(`run:${id}${event.metaKey || event.ctrlKey ? ':staged' : ''}`)}
      onClose={() => say('closed')}
      className="palette commands"
    />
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

// A menu opened from a button in a clipping card of glass (a backdrop root), anchored to it.
function Anchored() {
  const [open, setOpen] = useState(false)
  return (
    <div className="column">
      <Card className="clip" data-testid="clip">
        <Button
          className="trigger"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((shown) => !shown)}
        >
          Switcher
        </Button>
        {open && (
          <Menu
            label="Switcher"
            className="anchored"
            material={(query.get('menu') as MaterialId | null) ?? undefined}
            onClose={() => {
              setOpen(false)
              say('closed')
            }}
          >
            {['Yuki', 'Alma', 'Kami', 'Mori', 'Sora'].map((name) => (
              <MenuItem key={name} onSelect={() => say(`chose:${name}`)}>
                {name}
              </MenuItem>
            ))}
          </Menu>
        )}
      </Card>
      <Button>After</Button>
    </div>
  )
}

// Hundreds of results, as a long conversation's palette has.
const many = [
  ...Array.from({ length: 500 }, (_, k) => ({
    id: `message-${k}`,
    label: `Message ${k}`,
    detail: `${k % 28} days ago`,
    group: 'Messages',
    icon: <Icon name="mail" />,
    shortcut: '↩',
  })),
  ...Array.from({ length: 100 }, (_, k) => ({
    id: `command-${k}`,
    label: `Command ${k}`,
    detail: 'Command',
    group: 'Commands',
    icon: <Icon name="gear" />,
    shortcut: '↩',
  })),
]
function Many() {
  const [text, setText] = useState('')
  const busy = query.has('busy')
  return (
    <Palette
      modal
      label="Search"
      placeholder="Search"
      query={text}
      onQuery={setText}
      results={many.filter((result) => result.label.toLowerCase().includes(text.toLowerCase()))}
      onSelect={(id) => say(`run:${id}`)}
      onClose={() => say('closed')}
      className="palette commands"
      data-testid="many"
      ref={(node) => node?.setAttribute('data-ref', node.tagName)}
      input={{
        readOnly: busy,
        'aria-describedby': 'scope',
        ref: (node) => node?.setAttribute('data-ref', 'input'),
        onKeyDown: (event) => {
          // The host's keys come first: one it takes is not the palette's.
          if (event.key === 'ArrowDown' && event.altKey) event.preventDefault()
        },
      }}
    >
      <p id="scope">Only what is loaded</p>
    </Palette>
  )
}

// A sheet laid out in its header, body and footer.
function Regions() {
  const [open, setOpen] = useState(false)
  const ios = platform === 'ios'
  return (
    <div className="column">
      <Button onClick={() => setOpen(true)}>Rename</Button>
      {open && (
        <Sheet className="regions" onClose={() => setOpen(false)}>
          <SheetHeader
            heading="Rename character"
            description="The new name shows everywhere it is used."
            className="mine"
            data-testid="header"
            ref={(node) => node?.setAttribute('data-ref', 'header')}
            start={
              ios && (
                <Button kind="round" aria-label="Cancel" onClick={() => setOpen(false)}>
                  <Icon name="close" />
                </Button>
              )
            }
            end={
              ios && (
                <Button kind="round" aria-label="Done" onClick={() => setOpen(false)}>
                  <Icon name="share" />
                </Button>
              )
            }
          />
          <SheetBody data-testid="body" ref={(node) => node?.setAttribute('data-ref', 'body')}>
            <TextField aria-label="Name" defaultValue="Yuki" />
            {Array.from({ length: query.has('long') ? 30 : 1 }, (_, k) => (
              <p key={k}>Paragraph {k + 1} of what the sheet says.</p>
            ))}
          </SheetBody>
          <SheetFooter
            data-testid="footer"
            ref={(node) => node?.setAttribute('data-ref', 'footer')}
          >
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => say('saved')}>
              Save
            </Button>
          </SheetFooter>
        </Sheet>
      )}
    </div>
  )
}

// A window's sidebar: it collapses, floats over the content when narrow, and is resized.
function Shell() {
  const [open, setOpen] = useState(!query.has('closed'))
  const [width, setWidth] = useState(240)
  const overlay = query.has('overlay')
  const [place, setPlace] = useState('home')
  const id = useId()
  return (
    <div className="shell">
      <Sidebar
        id={id}
        label="Places"
        className="side"
        style={{ width }}
        open={open}
        overlay={overlay}
        onOpenChange={(next) => {
          setOpen(next)
          say(`open:${next}`)
        }}
        data-testid="sidebar"
        ref={(node) => node?.setAttribute('data-ref', 'sidebar')}
      >
        {['home', 'documents', 'photos'].map((name) => (
          <SidebarItem key={name} selected={place === name} onClick={() => setPlace(name)}>
            {name[0]!.toUpperCase() + name.slice(1)}
          </SidebarItem>
        ))}
      </Sidebar>
      {open && !overlay && (
        <Splitter
          aria-label="Resize sidebar"
          value={width}
          min={180}
          max={320}
          onChange={(value) => {
            setWidth(value)
            say(`width:${value}`)
          }}
          onReset={() => {
            setWidth(240)
            say('reset')
          }}
          className="mine"
          data-testid="splitter"
          ref={(node) => node?.setAttribute('data-ref', 'splitter')}
        />
      )}
      <main className="content" data-testid="content">
        <Button>Elsewhere</Button>
        <Button
          aria-label="Sidebar"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Sidebar
        </Button>
      </main>
    </div>
  )
}

// What a settings page is made of.
function Forms() {
  const [login, setLogin] = useState(true)
  const [models, setModels] = useState(['fast'])
  return (
    <div className="column wide">
      <SettingsGroup heading="General" description="How the app starts." data-testid="group">
        <SettingsRow label="Launch at login" description="Opens when you sign in.">
          <Toggle label="Launch at login" checked={login} onChange={setLogin} />
        </SettingsRow>
        <SettingsRow
          label="Models"
          description="The ones offered."
          data-testid="row"
          ref={(node) => node?.setAttribute('data-ref', 'row')}
        >
          {['fast', 'deep'].map((model) => (
            <Checkbox
              key={model}
              checked={models.includes(model)}
              onChange={(event) => {
                const next = event.target.checked
                  ? [...models, model]
                  : models.filter((name) => name !== model)
                setModels(next)
                say(`models:${next.join(',')}`)
              }}
              className={model === 'fast' ? 'mine' : undefined}
              style={model === 'fast' ? { marginRight: 4 } : undefined}
              data-testid={model}
              ref={model === 'fast' ? (node) => node?.setAttribute('data-ref', 'check') : undefined}
            >
              {model[0]!.toUpperCase() + model.slice(1)}
            </Checkbox>
          ))}
        </SettingsRow>
      </SettingsGroup>
      <Checkbox disabled data-testid="off">
        Unavailable
      </Checkbox>
      <Disclosure
        summary="Advanced"
        className="mine"
        data-testid="advanced"
        ref={(node) => node?.setAttribute('data-ref', 'details')}
        onToggle={(event) => say(`advanced:${event.currentTarget.open}`)}
      >
        <p>Only what most people never change.</p>
      </Disclosure>
      <Banner
        icon={<Icon name="wifi" />}
        action={<Button size="small">Retry</Button>}
        style={{ '--banner-tone': 'rgb(200, 40, 40)' } as CSSProperties}
        data-testid="banner"
      >
        Offline: changes are kept until the connection is back.
      </Banner>
      <EmptyState
        heading="No files yet"
        icon={<Icon name="folder" size={40} />}
        action={<Button onClick={() => say('upload')}>Upload</Button>}
        data-testid="empty"
      >
        Files Yuki makes or receives appear here.
      </EmptyState>
    </div>
  )
}

/*
 * Every control together, in each of its states, as a host's window lays them out: the look of
 * the whole set over the picture (tests/look.spec.ts).
 */
function Look() {
  const [on, setOn] = useState(true)
  const [view, setView] = useState('week')
  const [level, setLevel] = useState(60)
  const [copies, setCopies] = useState(3)
  const days = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]
  return (
    <div className="look">
      <div className="look-row" data-testid="variants">
        <Button variant="primary">Save</Button>
        <Button>Cancel</Button>
        <Button variant="plain">Learn more</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="look-row" data-testid="disabled">
        <Button variant="primary" disabled>
          Save off
        </Button>
        <Button disabled>Cancel off</Button>
        <Button variant="plain" disabled>
          Learn off
        </Button>
        <Button variant="destructive" disabled>
          Delete off
        </Button>
      </div>
      <div className="look-row" data-testid="sizes">
        <Button size="small">小</Button>
        <Button>一般</Button>
        <Button size="large">大</Button>
        <Button size="small" variant="plain">
          Small
        </Button>
        <Button size="large" variant="primary">
          Large
        </Button>
      </div>
      <div className="look-row" data-testid="line">
        <Button>Apply</Button>
        <Select aria-label="Mode" defaultValue="auto">
          <option value="auto">Automatic</option>
        </Select>
        <TextField aria-label="Name" defaultValue="Yuki" />
        <Stepper label="Copies" value={copies} min={0} max={3} onChange={setCopies} />
      </div>
      <div className="look-row" data-testid="fields">
        <TextField aria-label="Address" placeholder="Address" />
        <TextField aria-label="Locked" defaultValue="Locked" disabled />
        <SearchField aria-label="Find" placeholder="Find" />
        <Select aria-label="Locked mode" disabled defaultValue="a">
          <option value="a">Off</option>
        </Select>
      </div>
      <div className="look-row" data-testid="toolbar">
        <ButtonGroup label="History">
          <Button kind="toolbar" aria-label="Back">
            <Icon name="back" />
          </Button>
          <Button kind="toolbar" aria-label="Forward" disabled>
            <Icon name="forward" />
          </Button>
        </ButtonGroup>
        <Button kind="toolbar" aria-label="Share">
          <Icon name="share" />
        </Button>
        <Button kind="round" variant="plain" aria-label="Add">
          <Icon name="plus" />
        </Button>
        <Button kind="round" aria-label="Star" disabled>
          <Icon name="star" />
        </Button>
      </div>
      <div className="look-row" data-testid="checks">
        <Checkbox defaultChecked>Checked</Checkbox>
        <Checkbox>Unchecked</Checkbox>
        <Checkbox disabled>Unavailable</Checkbox>
        <Checkbox disabled defaultChecked>
          Kept
        </Checkbox>
      </div>
      <div className="look-row" data-testid="toggles">
        <Toggle label="Off" checked={false} onChange={() => {}} />
        <Toggle label="On" checked={on} onChange={setOn} />
        <Toggle label="Off locked" checked={false} onChange={() => {}} disabled />
        <Toggle label="On locked" checked onChange={() => {}} disabled />
      </div>
      <div className="look-row" data-testid="segments">
        <Segmented label="Range" items={days} value={view} onChange={setView} />
        <Segmented label="Locked range" items={days} value="day" onChange={() => {}} disabled />
      </div>
      <div className="look-row" data-testid="sliders">
        <Slider label="Level" value={level} min={0} max={100} onChange={setLevel} />
        <Slider label="Locked level" value={30} min={0} max={100} onChange={() => {}} disabled />
      </div>
      <SettingsGroup heading="Notifications" data-testid="settings">
        <SettingsRow label="Alerts" description="When a reply arrives.">
          <Toggle label="Alerts" checked={on} onChange={setOn} />
        </SettingsRow>
        <SettingsRow label="Sound">
          <Select aria-label="Sound" defaultValue="default">
            <option value="default">Default</option>
          </Select>
        </SettingsRow>
        <SettingsRow label="Server">
          <TextField aria-label="Server" defaultValue="localhost" />
        </SettingsRow>
      </SettingsGroup>
      <TextArea
        role="field"
        size="large"
        aria-label="Prompt"
        placeholder="Say something to Yuki"
        className="look-composer"
        start={
          <>
            <Button kind="round" variant="plain" aria-label="Attach">
              <Icon name="plus" />
            </Button>
            <Button kind="round" variant="plain" aria-label="Record" disabled>
              <Icon name="bell" />
            </Button>
          </>
        }
        end={
          <Button kind="round" variant="primary" aria-label="Send">
            <Icon name="share" />
          </Button>
        }
      />
      <TextArea aria-label="Notes" placeholder="Notes" />
      <div className="look-row">
        <Disclosure summary="Advanced" open>
          <p>Only what most people never change.</p>
        </Disclosure>
        <Tooltip text="Share this page">
          <Button>Hint</Button>
        </Tooltip>
      </div>
      <Banner icon={<Icon name="wifi" />} action={<Button size="small">Retry</Button>}>
        Offline: changes are kept until the connection is back.
      </Banner>
    </div>
  )
}

const cases: Record<string, () => ReactNode> = {
  look: () => <Look />,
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
        <Button kind="round" aria-label="Add" onClick={() => say('add')}>
          <Icon name="plus" />
        </Button>
        <Button kind="round" role="control.round" aria-label="Torch" onClick={() => say('torch')}>
          <Icon name="torch" />
        </Button>
        <Button onClick={() => say('capsule')}>Capsule</Button>
      </div>
      <div className="row">
        <Button aria-pressed onClick={() => say('selected')}>
          Selected
        </Button>
        <Button disabled onClick={() => say('disabled')}>
          Disabled
        </Button>
        <Button kind="toolbar" aria-label="Share" aria-pressed>
          <Icon name="share" />
        </Button>
      </div>
      <ButtonGroup label="Navigation">
        <Button kind="toolbar" aria-label="Back" onClick={() => say('back')}>
          <Icon name="back" />
        </Button>
        <Button kind="toolbar" aria-label="Forward" aria-pressed>
          <Icon name="forward" />
        </Button>
      </ButtonGroup>
    </div>
  ),
  toolbar: () => (
    <Toolbar label="Editing">
      <ButtonGroup label="History">
        <Button kind="toolbar" aria-label="Back">
          <Icon name="back" />
        </Button>
        <Button kind="toolbar" aria-label="Forward" disabled>
          <Icon name="forward" />
        </Button>
      </ButtonGroup>
      <Button kind="toolbar" aria-label="Share">
        <Icon name="share" />
      </Button>
      <Button kind="toolbar" aria-label="Star">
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
  variants: () => <Variants />,
  inputs: () => <Inputs />,
  select: () => <Choices />,
  richmenu: () => <RichMenu />,
  commands: () => <Commands />,
  anchored: () => <Anchored />,
  many: () => <Many />,
  regions: () => <Regions />,
  shell: () => <Shell />,
  forms: () => <Forms />,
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
        <Button kind="round" aria-label="Share">
          <Icon name="share" />
        </Button>
      </Tooltip>
      <Tooltip text="A longer description that runs well past one line, as a help tag does when it explains a setting.">
        <Button kind="round" aria-label="Help">
          ?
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
