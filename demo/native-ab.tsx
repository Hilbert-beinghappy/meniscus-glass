import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { installGlassFilters, setGlassEnvironment } from '../src/index.js'
import {
  Button,
  ButtonGroup,
  Checkbox,
  Disclosure,
  Glass,
  GlassGroup,
  GlassPlatform,
  Menu,
  MenuItem,
  MenuSeparator,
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
import ios from '../native/ios/layout.json' with { type: 'json' }
import macos from '../native/macos/layout.json' with { type: 'json' }
import { paintBackdrop } from './backdrops.js'
import { Icon } from './icons.js'

/*
 * The web half of the native A/B (scripts/native-ab/run.sh): each slot of
 * native/<platform>/layout.json drawn with this package's component at the place the platform's
 * own control lies (native/macos/NativeAB.swift, native/ios/NativeAB), over the same backdrop,
 * under GlassPlatform <platform>.
 *   platform=macos|ios; scene=<id> (none: the backdrop alone, exported for the native side);
 *   theme=light|dark; backdrop=picture|flat (backdrops.ts: its picture, or flat grey 128);
 *   state=base|sheet|alert|dialog|menu (the chrome scene's).
 * `window.ready` turns true once the fonts are in and the glass has bent.
 */
type Slot = { id: string; x: number; y: number; w: number; h: number; web: Web | null }
type Scene = { id: string; slots: Slot[] }
type Web = {
  component: string
  props?: Record<string, unknown>
  text?: string
  width?: number
  height?: number
  radius?: number
  options?: string[]
  size?: number
  gap?: number
  spacing?: number
  material?: string
  items?: string[]
  selected?: number
}

const query = new URLSearchParams(location.search)
const platform = query.get('platform') === 'ios' ? 'ios' : 'macos'
const layout = (platform === 'ios' ? ios : macos) as {
  size: { width: number; height: number }
  scenes: Scene[]
}
const theme = query.get('theme') === 'dark' ? 'dark' : 'light'
const sceneId = query.get('scene') ?? 'none'
const state = query.get('state') ?? 'base'
setGlassEnvironment({ theme })
installGlassFilters()

document.body.style.cssText = `margin:0;width:${layout.size.width}px;height:${layout.size.height}px;overflow:hidden;font:${platform === 'ios' ? 17 : 13}px/1.3 -apple-system,BlinkMacSystemFont,sans-serif;color:${theme === 'dark' ? '#fff' : '#000'}${platform === 'ios' ? ';-webkit-font-smoothing:antialiased' : ''}`
paintBackdrop(
  new URLSearchParams(
    query.get('backdrop') === 'flat' ? 'backdrop=flat&grey=128' : 'backdrop=picture',
  ),
  { x: 0, y: 0, w: 0, h: 0 },
  layout.size,
)
const canvas = document.querySelector('canvas')
if (canvas)
  canvas.style.cssText = `position:absolute;left:0;top:0;width:${layout.size.width}px;height:${layout.size.height}px`

const none = () => {}

function Control({ web }: { web: Web }) {
  const props = web.props ?? {}
  const sized: CSSProperties = { width: web.width, height: web.height, borderRadius: web.radius }
  switch (web.component) {
    case 'Button':
      return <Button {...props}>{web.text}</Button>
    case 'Toggle':
      return <Toggle {...(props as { label: string; checked: boolean })} onChange={none} />
    case 'Checkbox':
      return (
        <Checkbox {...props} onChange={none}>
          {web.text}
        </Checkbox>
      )
    case 'Stepper':
      return <Stepper {...(props as { label: string; value: number })} onChange={none} />
    case 'Slider':
      return (
        <div style={{ width: web.width }}>
          <Slider {...(props as { label: string; value: number })} onChange={none} />
        </div>
      )
    case 'Segmented':
      return (
        <Segmented
          {...(props as {
            label: string
            value: string
            items: { value: string; label: string }[]
          })}
          onChange={none}
        />
      )
    case 'Select':
      return (
        <Select {...props}>
          {web.options!.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      )
    case 'TextField':
      return <TextField {...props} style={{ width: web.width }} />
    case 'SearchField':
      return <SearchField {...props} style={{ width: web.width }} />
    case 'Disclosure':
      return (
        <div style={{ width: 160 }}>
          <Disclosure {...(props as { summary: string })}>{web.text}</Disclosure>
        </div>
      )
    case 'Text':
      return <span>{web.text}</span>
    case 'Glass':
      return (
        <Glass
          {...props}
          style={{ ...sized, display: 'grid', placeItems: 'center' }}
          data-glass-shape=""
        >
          {web.text}
        </Glass>
      )
    case 'GlassGroup':
      return (
        <GlassGroup
          spacing={web.spacing!}
          material={web.material as Parameters<typeof GlassGroup>[0]['material']}
          style={{ display: 'flex', gap: web.gap }}
        >
          {[0, 1].map((key) => (
            <div
              key={key}
              data-glass-shape=""
              style={{ width: web.size, height: web.size, borderRadius: '50%' }}
            />
          ))}
        </GlassGroup>
      )
    // The Mac's Form fills its frame and lays its section 20pt in from it, from the top; iOS's
    // list is given as wide as its group (layout.json).
    case 'Settings':
      return (
        <div
          style={
            platform === 'macos'
              ? { width: web.width, height: '100%', padding: 20, boxSizing: 'border-box' }
              : { width: web.width }
          }
        >
          <SettingsGroup heading="Section">
            <SettingsRow label="Notifications">
              <Toggle label="Notifications" checked onChange={none} />
            </SettingsRow>
            <SettingsRow label="Sound">
              <Select defaultValue="Glass" aria-label="Sound">
                <option>Glass</option>
                <option>Ping</option>
              </Select>
            </SettingsRow>
            <SettingsRow label="Version">1.0</SettingsRow>
          </SettingsGroup>
        </div>
      )
    // Its rows 10 in from its sides, below the title bar's 52, which lies over the sidebar on the
    // Mac (the window's lights and its toggle: the host's).
    case 'Sidebar':
      return (
        <Sidebar
          label="Mailboxes"
          style={{ width: '100%', height: '100%', padding: '52px 10px 0', boxSizing: 'border-box' }}
        >
          {web.items!.map((item, index) => (
            <SidebarItem key={item} selected={index === web.selected} icon={<Icon name="doc" />}>
              {item}
            </SidebarItem>
          ))}
        </Sidebar>
      )
    // iOS's navigation bar and tab bar, each where the app's lies (native/ios/layout.json).
    case 'NavLeading':
      return (
        <Button kind="round" aria-label="Folders">
          <Icon name="grid" size={20} />
        </Button>
      )
    case 'NavTrailing':
      return (
        <ButtonGroup label="Actions">
          <Button kind="toolbar" aria-label="Compose">
            <Icon name="doc" size={20} />
          </Button>
          <Button kind="toolbar" aria-label="More">
            <Icon name="plus" size={20} />
          </Button>
        </ButtonGroup>
      )
    // The app's search field lies in its navigation bar (`.navigationBarDrawer`), which iOS draws
    // as a plain field, not the floating glass capsule (`role="search"`).
    case 'SearchBar':
      return <SearchField placeholder="Search" aria-label="Search" style={{ width: 370 }} />
    case 'TabBar':
      return (
        <div style={{ width: 360 }}>
          <TabBar
            label="Sections"
            items={[
              { value: 'inbox', label: 'Inbox', icon: <Icon name="mail" size={22} /> },
              { value: 'drafts', label: 'Drafts', icon: <Icon name="doc" size={22} /> },
              { value: 'sent', label: 'Sent', icon: <Icon name="plane" size={22} /> },
              { value: 'search', label: 'Search', icon: <Icon name="search" size={22} /> },
            ]}
            value="inbox"
            onChange={none}
          />
        </div>
      )
    case 'Toolbar':
      // The Mac merges the toolbar's items into one capsule, the search field beside it, and lays
      // the band they lie on from just before them to the window's end: here the slot's.
      return (
        <div style={{ width: '100%' }}>
          <Toolbar label="Actions">
            <ButtonGroup label="Edit">
              <Button kind="toolbar" aria-label="Compose">
                <Icon name="doc" />
              </Button>
              <Button kind="toolbar" aria-label="Share">
                <Icon name="share" />
              </Button>
              <Button kind="toolbar" aria-label="Delete">
                <Icon name="close" />
              </Button>
            </ButtonGroup>
            <SearchField
              role="search"
              placeholder="Search"
              aria-label="Search"
              style={{ width: 326 }}
            />
          </Toolbar>
        </div>
      )
  }
  return null
}

function Place({ slot, children }: { slot: Slot; children: ReactNode }) {
  return (
    <div
      data-slot={slot.id}
      style={{
        position: 'absolute',
        left: slot.x,
        top: slot.y,
        width: slot.w,
        height: slot.h,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </div>
  )
}

// The chrome scene's states on iOS, each at the frame the app's lies at: a sheet at its medium
// detent with its bar's close and confirm buttons, an alert, a confirmation dialog (on iOS 27 a
// popover in the middle: a sheet of the `menu` glass) and the bar's menu.
const at = (x: number, y: number, width: number, height?: number): CSSProperties => ({
  position: 'fixed',
  inset: 'auto',
  left: x,
  top: y,
  width,
  height,
  margin: 0,
})

function OpenedIOS() {
  if (state === 'sheet')
    return (
      <Sheet onClose={none} style={at(8, 415, 386, 451)}>
        <SheetHeader
          heading="Sheet title"
          start={
            <Button kind="round" aria-label="Cancel">
              <Icon name="close" size={18} />
            </Button>
          }
          end={
            <Button kind="round" variant="primary" aria-label="Done">
              <Icon name="plus" size={18} />
            </Button>
          }
        />
        <SheetBody>A sheet over the page, its buttons in its bar.</SheetBody>
      </Sheet>
    )
  if (state === 'alert' || state === 'dialog')
    return (
      <Sheet
        onClose={none}
        role={state === 'alert' ? 'alert' : 'menu'}
        style={state === 'alert' ? at(41, 375, 320) : at(81, 346, 240)}
      >
        <SheetHeader
          heading={state === 'alert' ? 'Alert title' : 'Dialog title'}
          description={state === 'alert' ? "An alert's message." : "A dialog's message."}
        />
        <SheetFooter>
          {state === 'alert' ? (
            <>
              <Button>Cancel</Button>
              <Button>OK</Button>
            </>
          ) : (
            <>
              <Button variant="destructive">Delete</Button>
              <Button>Archive</Button>
            </>
          )}
        </SheetFooter>
      </Sheet>
    )
  if (state === 'menu')
    return (
      <Menu label="Actions" onClose={none} style={{ left: 136, top: 62, margin: 0 }}>
        <MenuItem onSelect={none} icon={<Icon name="doc" />}>
          New Message
        </MenuItem>
        <MenuItem onSelect={none} icon={<Icon name="back" />}>
          Reply
        </MenuItem>
        <MenuItem onSelect={none} icon={<Icon name="forward" />}>
          Forward
        </MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={none} icon={<Icon name="star" />}>
          Flag
        </MenuItem>
        <MenuItem onSelect={none} icon={<Icon name="close" />}>
          Delete
        </MenuItem>
      </Menu>
    )
  return null
}

// The chrome scene's states: what the native window opens over itself. A sheet's buttons are
// SwiftUI's default and prominent ones at AppKit's regular size (the package's small); an alert's
// are 28 tall across it.
function Opened() {
  if (platform === 'ios') return <OpenedIOS />
  if (state === 'sheet' || state === 'alert')
    return (
      <Sheet onClose={none} role={state} style={{ width: state === 'sheet' ? 360 : 260 }}>
        <SheetHeader
          heading={state === 'sheet' ? 'Sheet title' : 'Alert title'}
          description={state === 'alert' ? "An alert's message." : undefined}
        />
        {state === 'sheet' && (
          <SheetBody>A sheet over the window, its buttons at the end.</SheetBody>
        )}
        <SheetFooter>
          <Button variant="bordered" size={state === 'sheet' ? 'small' : 'regular'}>
            Cancel
          </Button>
          <Button variant="primary" size={state === 'sheet' ? 'small' : 'regular'}>
            OK
          </Button>
        </SheetFooter>
      </Sheet>
    )
  if (state === 'menu')
    return (
      <Menu label="Actions" onClose={none} style={{ left: 420, top: 195, margin: 0 }}>
        <MenuItem onSelect={none}>New Message</MenuItem>
        <MenuItem onSelect={none}>Reply</MenuItem>
        <MenuItem onSelect={none}>Forward</MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={none} type="checkbox" checked shortcut="⌘L">
          Flag
        </MenuItem>
        <MenuItem onSelect={none}>Delete</MenuItem>
      </Menu>
    )
  return null
}

function Page() {
  const scene = layout.scenes.find((scene) => scene.id === sceneId)
  const [shown, setShown] = useState(false)
  useEffect(() => setShown(true), [])
  return (
    <GlassPlatform value={platform}>
      {scene?.slots.map(
        (slot) =>
          slot.web && (
            <Place key={slot.id} slot={slot}>
              <Control web={slot.web} />
            </Place>
          ),
      )}
      {scene && shown && <Opened />}
    </GlassPlatform>
  )
}

createRoot(document.getElementById('root')!).render(<Page />)
void document.fonts.ready.then(async () => {
  // The glass bends in on its spring: let it settle.
  await new Promise((resolve) => setTimeout(resolve, 1500))
  Object.assign(window, { ready: true })
})
