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
  TextField,
  Toggle,
  Toolbar,
} from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import layout from '../native/layout.json' with { type: 'json' }
import { paintBackdrop } from './backdrops.js'
import { Icon } from './icons.js'

/*
 * The web half of the native A/B (scripts/native-ab/run.sh): each slot of native/layout.json
 * drawn with this package's component at the place the Mac's own control lies
 * (native/macos/NativeAB.swift), over the same backdrop, under GlassPlatform macos.
 *   scene=<id> (none: the backdrop alone, exported for the native window); theme=light|dark;
 *   backdrop=picture|flat (backdrops.ts: its picture, or flat grey 128);
 *   state=base|sheet|alert|menu (the chrome scene's).
 * `window.ready` turns true once the fonts are in and the glass has bent.
 */
type Slot = (typeof layout.scenes)[number]['slots'][number]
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
const theme = query.get('theme') === 'dark' ? 'dark' : 'light'
const sceneId = query.get('scene') ?? 'none'
const state = query.get('state') ?? 'base'
setGlassEnvironment({ theme })
installGlassFilters()

document.body.style.cssText = `margin:0;width:${layout.size.width}px;height:${layout.size.height}px;overflow:hidden;font:13px/1.3 -apple-system,BlinkMacSystemFont,sans-serif;color:${theme === 'dark' ? '#fff' : '#000'}`
if (query.get('backdrop') === 'flat')
  paintBackdrop(new URLSearchParams('backdrop=flat&grey=128'), { x: 0, y: 0, w: 0, h: 0 })
else paintBackdrop(new URLSearchParams('backdrop=picture'), { x: 0, y: 0, w: 0, h: 0 })
const canvas = document.querySelector('canvas')
if (canvas) canvas.style.cssText = 'position:absolute;left:0;top:0;width:1100px;height:720px'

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
          material={web.material as 'macos.control'}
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
    case 'Settings':
      return (
        <div style={{ width: web.width }}>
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
    case 'Sidebar':
      return (
        <Sidebar label="Mailboxes" style={{ width: '100%', height: '100%' }}>
          {web.items!.map((item, index) => (
            <SidebarItem key={item} selected={index === web.selected} icon={<Icon name="doc" />}>
              {item}
            </SidebarItem>
          ))}
        </Sidebar>
      )
    case 'Toolbar':
      // The Mac merges the toolbar's items into one capsule, the search field beside it.
      return (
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

// The chrome scene's states: what the native window opens over itself.
function Opened() {
  if (state === 'sheet' || state === 'alert')
    return (
      <Sheet onClose={none} style={{ width: state === 'sheet' ? 360 : 260 }}>
        <SheetHeader
          heading={state === 'sheet' ? 'Sheet title' : 'Alert title'}
          description={state === 'alert' ? "An alert's message." : undefined}
        />
        {state === 'sheet' && (
          <SheetBody>A sheet over the window, its buttons at the end.</SheetBody>
        )}
        <SheetFooter>
          <Button>Cancel</Button>
          <Button variant="primary">OK</Button>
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
    <GlassPlatform value="macos">
      {scene?.slots.map(
        (slot) =>
          slot.web && (
            <Place key={slot.id} slot={slot}>
              <Control web={slot.web as Web} />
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
