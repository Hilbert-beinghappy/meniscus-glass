import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { installGlassFilters, setGlassEnvironment } from '../src/index.js'
import {
  Button,
  ButtonGroup,
  ControlButton,
  ControlModule,
  ControlSlider,
  Dock,
  Folder,
  GlassPlatform,
  LockSheet,
  Menu,
  MenuItem,
  MenuSeparator,
  Notification,
  NotificationList,
  PageDots,
  Palette,
  Scrim,
  SearchField,
  Segmented,
  Sidebar,
  SidebarItem,
  Slider,
  Stepper,
  TabBar,
  Toggle,
  Toolbar,
} from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import './gallery.css'
import { Icon, type IconName } from './icons.js'

/*
 * The gallery: an iPhone's screen (375×812) beside a Mac's desktop (960×812), each over a
 * wallpaper the page draws itself from gradients (nothing is loaded), every surface named by its
 * role and drawn for its stage's platform (GlassPlatform).
 *   screen=lock|home|folder|cc|app: the phone's screen (lock unless named);
 *   theme=light|dark.
 * The pickers above change both, and the address follows.
 */
type Screen = 'lock' | 'home' | 'folder' | 'cc' | 'app'
type Theme = 'light' | 'dark'
const screens: { value: Screen; label: string }[] = [
  { value: 'lock', label: 'Lock' },
  { value: 'home', label: 'Home' },
  { value: 'folder', label: 'Folder' },
  { value: 'cc', label: 'Control Center' },
  { value: 'app', label: 'App' },
]
const query = new URLSearchParams(location.search)
const first = {
  screen: screens.find((screen) => screen.value === query.get('screen'))?.value ?? 'lock',
  theme: (query.get('theme') === 'dark' ? 'dark' : 'light') as Theme,
}
setGlassEnvironment({ theme: first.theme })
installGlassFilters()

// An app's icon: a rounded square in its hue with its glyph, opaque, as icons are.
const AppIcon = ({ icon, hue, size = 60 }: { icon: IconName; hue: number; size?: number }) => (
  <span className="icon" style={{ '--hue': hue, '--size': `${size}px` } as CSSProperties}>
    <Icon name={icon} size={size * 0.5} />
  </span>
)
const App = ({ name, icon, hue }: { name: string; icon: IconName; hue: number }) => (
  <button type="button" className="app">
    <AppIcon icon={icon} hue={hue} />
    <span>{name}</span>
  </button>
)
const grid: { name: string; icon: IconName; hue: number }[] = [
  { name: 'Weather', icon: 'sun', hue: 210 },
  { name: 'Calendar', icon: 'calendar', hue: 5 },
  { name: 'Photos', icon: 'photo', hue: 40 },
  { name: 'Camera', icon: 'camera', hue: 230 },
  { name: 'Clock', icon: 'timer', hue: 260 },
  { name: 'Notes', icon: 'doc', hue: 48 },
  { name: 'Reminders', icon: 'bell', hue: 20 },
  { name: 'Maps', icon: 'star', hue: 140 },
  { name: 'Contacts', icon: 'person', hue: 200 },
  { name: 'Files', icon: 'folder', hue: 215 },
  { name: 'Home', icon: 'house', hue: 30 },
  { name: 'Podcasts', icon: 'speaker', hue: 285 },
  { name: 'Settings', icon: 'gear', hue: 220 },
  { name: 'Stocks', icon: 'antenna', hue: 160 },
]
const folders: { name: string; apps: { name: string; icon: IconName; hue: number }[] }[] = [
  {
    name: 'Utilities',
    apps: [
      { name: 'Calculator', icon: 'grid', hue: 30 },
      { name: 'Compass', icon: 'star', hue: 0 },
      { name: 'Voice Memos', icon: 'speaker', hue: 350 },
      { name: 'Measure', icon: 'plus', hue: 60 },
      { name: 'Magnifier', icon: 'search', hue: 190 },
    ],
  },
  {
    name: 'Creativity',
    apps: [
      { name: 'Sketch', icon: 'star', hue: 320 },
      { name: 'Studio', icon: 'music', hue: 270 },
      { name: 'Frames', icon: 'photo', hue: 170 },
      { name: 'Clips', icon: 'play', hue: 100 },
    ],
  },
]

function StatusBar() {
  return (
    <div className="status" aria-hidden="true">
      <span>9:41</span>
      <span className="status-icons">
        <Icon name="antenna" size={16} />
        <Icon name="wifi" size={16} />
        <span className="battery" />
      </span>
    </div>
  )
}

const notices = [
  { app: 'Calendar', icon: 'calendar', time: 'now', body: 'Design review at 10:00 in Room 4' },
  { app: 'Weather', icon: 'sun', time: '12m ago', body: 'Light rain expected this afternoon' },
  { app: 'Mail', icon: 'mail', time: '34m ago', body: 'Three new messages in Inbox' },
  { app: 'Fitness', icon: 'timer', time: '1h ago', body: 'You are halfway to your goal' },
  { app: 'Podcasts', icon: 'speaker', time: '2h ago', body: 'A new episode is available' },
  { app: 'Photos', icon: 'photo', time: '3h ago', body: 'A new memory is ready to watch' },
] as const

function Lock({ onUnlock }: { onUnlock(): void }) {
  const [shown, setShown] = useState<readonly (typeof notices)[number][]>(notices)
  return (
    <LockSheet label="Lock screen" onUnlock={onUnlock} className="lock wallpaper-ios">
      <div className="lock-time">
        <p>Monday, December 7</p>
        <p className="clock">9:41</p>
      </div>
      <NotificationList
        label="Notification Center"
        onClear={() => setShown([])}
        className="lock-notifications"
      >
        {shown.map((notice) => (
          <Notification
            key={notice.app}
            title={notice.app}
            time={notice.time}
            body={notice.body}
            icon={<Icon name={notice.icon} />}
          />
        ))}
      </NotificationList>
      <div className="lock-buttons">
        <Button kind="round" role="control.round" aria-label="Flashlight">
          <Icon name="torch" size={22} />
        </Button>
        <Button kind="round" role="control.round" aria-label="Camera">
          <Icon name="camera" size={22} />
        </Button>
      </div>
      <span className="indicator" aria-hidden="true" />
    </LockSheet>
  )
}

function Home({
  theme,
  folder,
  onFolder,
}: {
  theme: Theme
  folder: boolean
  onFolder(open: boolean): void
}) {
  return (
    <div className="home">
      {theme === 'dark' && <Scrim role="scrim.wallpaper" open />}
      <div className="apps">
        {grid.slice(0, 6).map((app) => (
          <App key={app.name} {...app} />
        ))}
        {folders.map((entry, index) => (
          <Folder
            key={entry.name}
            label={entry.name}
            open={folder && index === 0}
            onOpenChange={onFolder}
            preview={entry.apps.slice(0, 9).map((app) => (
              <span key={app.name} className="mini" style={{ '--hue': app.hue } as CSSProperties} />
            ))}
          >
            {entry.apps.map((app) => (
              <App key={app.name} {...app} />
            ))}
          </Folder>
        ))}
        {grid.slice(6).map((app) => (
          <App key={app.name} {...app} />
        ))}
      </div>
      <PageDots count={3} current={0} label="Page 1 of 3" className="home-dots" />
      <Dock label="Dock" className="home-dock">
        {(
          [
            ['Phone', 'antenna', 130],
            ['Safari', 'search', 205],
            ['Messages', 'mail', 120],
            ['Music', 'music', 350],
          ] as const
        ).map(([name, icon, hue]) => (
          <button key={name} type="button" className="app" aria-label={name}>
            <AppIcon icon={icon} hue={hue} />
          </button>
        ))}
      </Dock>
    </div>
  )
}

function ControlCentre() {
  const [on, setOn] = useState({ wifi: true, bluetooth: true, plane: false, cell: true })
  const [focus, setFocus] = useState(false)
  const [brightness, setBrightness] = useState(0.62)
  const [volume, setVolume] = useState(0.35)
  const [extras, setExtras] = useState<Record<string, boolean>>({ lock: true })
  const round = (key: keyof typeof on, label: string, icon: IconName) => (
    <ControlButton
      key={key}
      label={label}
      on={on[key]}
      onChange={(value) => setOn({ ...on, [key]: value })}
    >
      <Icon name={icon} size={26} />
    </ControlButton>
  )
  const extra = (key: string, label: string, icon: IconName) => (
    <ControlButton
      key={key}
      label={label}
      on={!!extras[key]}
      onChange={(value) => setExtras({ ...extras, [key]: value })}
    >
      <Icon name={icon} size={26} />
    </ControlButton>
  )
  return (
    <div className="cc">
      {round('wifi', 'Wi-Fi', 'wifi')}
      {round('bluetooth', 'Bluetooth', 'bluetooth')}
      <ControlModule className="cc-playing">
        <span className="cc-art" />
        <strong>Evening Sketches</strong>
        <span>Studio Sessions</span>
        <Icon name="play" size={22} />
      </ControlModule>
      {round('plane', 'Airplane Mode', 'plane')}
      {round('cell', 'Cellular', 'antenna')}
      <ControlButton
        kind="capsule"
        label="Focus"
        on={focus}
        onChange={setFocus}
        className="cc-focus"
      >
        <Icon name="moon" size={22} /> Focus
      </ControlButton>
      <ControlSlider
        label="Brightness"
        value={brightness}
        onChange={setBrightness}
        className="cc-brightness"
      >
        <Icon name="sun" size={22} />
      </ControlSlider>
      <ControlSlider label="Volume" value={volume} onChange={setVolume} className="cc-volume">
        <Icon name="speaker" size={22} />
      </ControlSlider>
      {extra('lock', 'Orientation Lock', 'lock')}
      {extra('mirror', 'Screen Mirroring', 'grid')}
      {extra('torch', 'Flashlight', 'torch')}
      {extra('timer', 'Timer', 'timer')}
      {extra('calc', 'Calculator', 'grid')}
      {extra('camera', 'Camera', 'camera')}
    </div>
  )
}

const albums = [
  ['Low Tide', 'Harbour Lights', 190],
  ['Paper Moons', 'The Quiet Hours', 280],
  ['Firelines', 'North Coast', 15],
  ['Glasshouse', 'Meridian', 160],
  ['Slow Orbit', 'Field Notes', 230],
  ['Saltwater', 'Low Season', 45],
  ['Afterglow', 'Seven Rooms', 330],
  ['Kites', 'Open Air', 95],
] as const

function AppScreen() {
  const [view, setView] = useState('albums')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('library')
  return (
    <div className="app-screen">
      <div className="app-scroll">
        <h2>Library</h2>
        <SearchField
          role="search"
          aria-label="Search the library"
          placeholder="Artists, Songs, Albums"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Segmented
          label="Library view"
          items={[
            { value: 'albums', label: 'Albums' },
            { value: 'songs', label: 'Songs' },
            { value: 'artists', label: 'Artists' },
          ]}
          value={view}
          onChange={setView}
        />
        <div className="albums">
          {albums.map(([title, artist, hue]) => (
            <figure key={title}>
              <span className="cover" style={{ '--hue': hue } as CSSProperties} />
              <figcaption>
                <strong>{title}</strong>
                <span>{artist}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="app-nav">
        <Button kind="round" aria-label="Add">
          <Icon name="plus" size={20} />
        </Button>
        <Button kind="round" aria-label="Account">
          <Icon name="person" size={20} />
        </Button>
      </div>
      <div className="app-tabs">
        <TabBar
          label="Sections"
          items={[
            { value: 'home', label: 'Home', icon: <Icon name="house" size={22} /> },
            { value: 'new', label: 'New', icon: <Icon name="star" size={22} /> },
            { value: 'radio', label: 'Radio', icon: <Icon name="antenna" size={22} /> },
            { value: 'library', label: 'Library', icon: <Icon name="music" size={22} /> },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>
    </div>
  )
}

function Phone({
  screen,
  theme,
  onScreen,
}: {
  screen: Screen
  theme: Theme
  onScreen(screen: Screen): void
}) {
  return (
    <section className="phone wallpaper-ios" aria-label="iPhone" data-screen={screen}>
      {screen === 'app' ? (
        <AppScreen />
      ) : (
        <Home
          theme={theme}
          folder={screen === 'folder'}
          onFolder={(open) => onScreen(open ? 'folder' : 'home')}
        />
      )}
      <Scrim role="scrim.controls" open={screen === 'cc'} onClick={() => onScreen('home')} />
      {screen === 'cc' && <ControlCentre />}
      {screen === 'lock' && <Lock onUnlock={() => onScreen('home')} />}
      <StatusBar />
    </section>
  )
}

const photos = Array.from({ length: 24 }, (_, index) => (index * 47 + 12) % 360)
const results = [
  { id: 'calendar', label: 'Calendar', detail: 'Application', icon: 'calendar' },
  { id: 'calculator', label: 'Calculator', detail: 'Application', icon: 'grid' },
  { id: 'review', label: 'Design review', detail: 'Calendar event, 10:00', icon: 'doc' },
] as const

function Desktop() {
  const desktop = useRef<HTMLElement>(null)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>({ x: 640, y: 470 })
  const [spotlight, setSpotlight] = useState('Cal')
  const [on, setOn] = useState({ wifi: true, bluetooth: true, airdrop: false })
  const [focus, setFocus] = useState(true)
  const [display, setDisplay] = useState(0.7)
  const [sound, setSound] = useState(0.45)
  const [place, setPlace] = useState('library')
  const [menuBar, setMenuBar] = useState(true)
  const [size, setSize] = useState(64)
  const [icons, setIcons] = useState('medium')
  const [columns, setColumns] = useState(4)
  // A menu opened near the desktop's edge is kept within it. It lies in the top layer, placed
  // from the desktop's corner (its anchor).
  useLayoutEffect(() => {
    if (!menu) return
    const stage = desktop.current!,
      pane = document.querySelector<HTMLElement>('.context')!
    pane.style.setProperty('--x', `${Math.min(menu.x, stage.clientWidth - pane.offsetWidth)}px`)
    pane.style.setProperty('--y', `${Math.min(menu.y, stage.clientHeight - pane.offsetHeight)}px`)
  }, [menu])
  const round = (key: keyof typeof on, label: string, icon: IconName) => (
    <ControlButton label={label} on={on[key]} onChange={(value) => setOn({ ...on, [key]: value })}>
      <Icon name={icon} size={24} />
    </ControlButton>
  )
  return (
    <section
      ref={desktop}
      className="desktop wallpaper-mac"
      aria-label="Mac"
      onContextMenu={(event) => {
        if (event.target !== event.currentTarget) return
        event.preventDefault()
        const box = event.currentTarget.getBoundingClientRect()
        setMenu({ x: event.clientX - box.left, y: event.clientY - box.top })
      }}
    >
      <div className="menubar" aria-hidden="true">
        <strong>Library</strong>
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Go</span>
        <span>Window</span>
        <span className="menubar-end">Mon 7 Dec 9:41</span>
      </div>
      <section className="window photos" aria-label="Photos">
        <div className="photos-grid">
          {photos.map((hue, index) => (
            <span key={index} style={{ '--hue': hue } as CSSProperties} />
          ))}
        </div>
        <Sidebar label="Sidebar" className="photos-sidebar">
          <span className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {(
            [
              ['library', 'Library', 'photo'],
              ['memories', 'Memories', 'play'],
              ['favourites', 'Favourites', 'star'],
              ['people', 'People', 'person'],
              ['albums', 'Albums', 'folder'],
            ] as const
          ).map(([value, label, icon]) => (
            <SidebarItem
              key={value}
              selected={place === value}
              onClick={() => setPlace(value)}
              icon={<Icon name={icon} size={16} />}
            >
              {label}
            </SidebarItem>
          ))}
        </Sidebar>
        <Toolbar label="Photos" className="photos-toolbar">
          <ButtonGroup label="Navigation">
            <Button kind="toolbar" aria-label="Back">
              <Icon name="back" />
            </Button>
            <Button kind="toolbar" aria-label="Forward">
              <Icon name="forward" />
            </Button>
          </ButtonGroup>
          <strong className="photos-title">Library</strong>
          <Button kind="toolbar" aria-label="Share">
            <Icon name="share" />
          </Button>
        </Toolbar>
      </section>
      <section className="window settings" aria-label="Settings">
        <h2>Dock &amp; Menu Bar</h2>
        <div className="setting">
          <span>Show in menu bar</span>
          <Toggle label="Show in menu bar" checked={menuBar} onChange={setMenuBar} />
        </div>
        <div className="setting">
          <span>Dock size</span>
          <Slider
            label="Dock size"
            value={size}
            min={16}
            max={128}
            valueText={(value) => `${value} pt`}
            onChange={setSize}
          />
        </div>
        <div className="setting">
          <span>Icon size</span>
          <Segmented
            label="Icon size"
            kind="radio"
            items={[
              { value: 'small', label: 'Small' },
              { value: 'medium', label: 'Medium' },
              { value: 'large', label: 'Large' },
            ]}
            value={icons}
            onChange={setIcons}
          />
        </div>
        <div className="setting">
          <span>Columns: {columns}</span>
          <Stepper label="Columns" value={columns} min={1} max={8} onChange={setColumns} />
        </div>
      </section>
      <Notification
        title="Calendar"
        time="now"
        body="Design review at 10:00 in Room 4"
        icon={<Icon name="calendar" />}
        className="banner"
      />
      <div className="mac-cc">
        <div className="mac-cc-row">
          {round('wifi', 'Wi-Fi', 'wifi')}
          {round('bluetooth', 'Bluetooth', 'bluetooth')}
          {round('airdrop', 'AirDrop', 'antenna')}
        </div>
        <ControlSlider
          label="Display"
          orientation="horizontal"
          value={display}
          onChange={setDisplay}
        >
          <Icon name="sun" size={14} />
        </ControlSlider>
        <ControlSlider label="Sound" orientation="horizontal" value={sound} onChange={setSound}>
          <Icon name="speaker" size={14} />
        </ControlSlider>
        <ControlModule className="mac-playing">
          <span className="cc-art" />
          <span>
            <strong>Evening Sketches</strong>
            <span>Studio Sessions</span>
          </span>
          <Icon name="play" size={20} />
        </ControlModule>
        <div className="mac-cc-row">
          <ControlButton kind="capsule" label="Focus" on={focus} onChange={setFocus}>
            <Icon name="moon" size={14} /> Focus
          </ControlButton>
        </div>
      </div>
      <Palette
        label="Spotlight"
        placeholder="Spotlight Search"
        query={spotlight}
        onQuery={setSpotlight}
        results={results
          .filter((result) => result.label.toLowerCase().includes(spotlight.toLowerCase()))
          .map((result) => ({ ...result, icon: <Icon name={result.icon} size={20} /> }))}
        onSelect={() => setSpotlight('')}
        className="spotlight"
      />
      {menu && (
        <Menu
          key={`${menu.x},${menu.y}`}
          label="Desktop"
          onClose={() => setMenu(null)}
          className="context"
        >
          <MenuItem onSelect={() => {}}>New Folder</MenuItem>
          <MenuItem onSelect={() => {}} shortcut="⌘I">
            Get Info
          </MenuItem>
          <MenuItem onSelect={() => {}} disabled>
            Paste Item
          </MenuItem>
          <MenuSeparator />
          <MenuItem onSelect={() => {}}>Change Wallpaper…</MenuItem>
          <MenuItem onSelect={() => {}}>Use Stacks</MenuItem>
          <MenuItem onSelect={() => {}}>Show View Options</MenuItem>
        </Menu>
      )}
      <Dock label="Dock" className="mac-dock">
        {(
          [
            ['Files', 'folder', 210],
            ['Mail', 'mail', 205],
            ['Calendar', 'calendar', 5],
            ['Photos', 'photo', 40],
            ['Music', 'music', 350],
            ['Notes', 'doc', 48],
            ['Settings', 'gear', 220],
          ] as const
        ).map(([name, icon, hue]) => (
          <button key={name} type="button" className="app" aria-label={name}>
            <AppIcon icon={icon} hue={hue} size={50} />
          </button>
        ))}
      </Dock>
    </section>
  )
}

function Gallery() {
  const [screen, setScreen] = useState<Screen>(first.screen)
  const [theme, setTheme] = useState<Theme>(first.theme)
  useLayoutEffect(() => {
    setGlassEnvironment({ theme })
    history.replaceState(null, '', `?${new URLSearchParams({ screen, theme })}`)
  }, [screen, theme])
  return (
    <>
      <header className="bar">
        <h1>meniscus-glass</h1>
        <Segmented
          label="iPhone screen"
          kind="radio"
          items={screens}
          value={screen}
          onChange={setScreen}
        />
        <Segmented
          label="Appearance"
          kind="radio"
          items={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          value={theme}
          onChange={setTheme}
        />
      </header>
      <main className="stages">
        <GlassPlatform value="ios">
          <Phone screen={screen} theme={theme} onScreen={setScreen} />
        </GlassPlatform>
        <GlassPlatform value="macos">
          <Desktop />
        </GlassPlatform>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<Gallery />)
