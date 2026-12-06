import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { dropIn, installGlassFilters, type GlassOptions } from '../src/index.js'
import { Segmented, Slider, Toggle, useGlass, usePress } from '../src/react/index.js'
import '../css/glass.css'
import '../css/controls.css'
import './demo.css'

/*
 * The package's showcase: `scene=showcase` lays its glass over a picture (a sidebar and a
 * composer that carry text, a toolbar, a card of controls, a send button that drops a bubble in);
 * `scene=flat&grey=<0–255>` lays one pane over a flat grey, for measuring its tone and rim.
 * `theme=dark` starts it dark.
 */
const query = new URLSearchParams(location.search)
document.documentElement.dataset.theme = query.get('theme') === 'dark' ? 'dark' : 'light'
installGlassFilters()

function Pane({
  options = { lens: 'pane' },
  className,
  children,
}: {
  options?: GlassOptions
  className: string
  children?: ReactNode
}) {
  const glass = useGlass<HTMLDivElement>(options)
  return (
    <div
      ref={glass.ref}
      data-glass={options.sized ? 'sized' : 'pane'}
      className={`glass ${className}`}
    >
      {children}
    </div>
  )
}

function GlassButton({
  label,
  send = false,
  onClick,
  children,
}: {
  label: string
  send?: boolean
  onClick(): void
  children: ReactNode
}) {
  const glass = useGlass<HTMLButtonElement>({ lens: 'pane', dockRim: send }),
    press = usePress<HTMLButtonElement>('compact')
  return (
    <button
      ref={(node) => {
        glass.ref.current = node
        press.current = node
      }}
      type="button"
      aria-label={label}
      data-glass="pane"
      data-press
      className={`glass button ${send ? 'send' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function Bubble({ text, origin }: { text: string; origin?: () => DOMRect | undefined }) {
  const surface = useRef<HTMLSpanElement>(null),
    copy = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!origin) return
    const list = surface.current!.closest('.messages')!
    dropIn(surface.current!, copy.current!, {
      outgoing: true,
      origin: origin(),
      room: (box) => list.getBoundingClientRect().bottom - box.bottom + 40,
    })
  }, [])
  return (
    <div className="bubble">
      <span ref={surface} className="bubble-surface" data-drop-surface aria-hidden="true" />
      <div ref={copy} className="bubble-copy">
        {text}
      </div>
    </div>
  )
}

const lines = [
  'Liquid glass bends what lies beneath it at the rim.',
  'Its face takes the Dock’s tone; its edge catches the light.',
  'Held, a control clears into a lens and springs back.',
]

function Showcase() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [on, setOn] = useState(false)
  const [tint, setTint] = useState<'clear' | 'tinted'>('clear')
  const [level, setLevel] = useState(60)
  const [bubbles, setBubbles] = useState<{ text: string; dropped: boolean }[]>(
    lines.map((text) => ({ text, dropped: false })),
  )
  const composer = useRef<HTMLDivElement>(null)
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
  }
  return (
    <div className="stage">
      <Picture />
      <Pane options={{ lens: 'pane', sized: true }} className="sidebar">
        <h2>Glass</h2>
        {['Panes', 'Controls', 'Motion', 'Frost'].map((name) => (
          <p key={name}>{name}</p>
        ))}
      </Pane>
      <div className="toolbar">
        <GlassButton label="Switch theme" onClick={flip}>
          {theme === 'dark' ? '☀︎' : '☾'}
        </GlassButton>
      </div>
      <div className="messages">
        {bubbles.map((bubble, index) => (
          <Bubble
            key={index}
            text={bubble.text}
            origin={bubble.dropped ? () => composer.current?.getBoundingClientRect() : undefined}
          />
        ))}
      </div>
      <Pane className="card">
        <label className="row">
          Lens
          <Toggle label="Glass switch" checked={on} onChange={setOn} />
        </label>
        <Segmented
          label="Tint"
          items={[
            { value: 'clear', label: 'Clear' },
            { value: 'tinted', label: 'Tinted' },
          ]}
          value={tint}
          onChange={(value) => {
            setTint(value)
            document.documentElement.dataset.glassTint = value === 'tinted' ? '1' : '0.49'
          }}
        />
        <Slider label="Level" value={level} min={0} max={100} onChange={setLevel} />
      </Pane>
      <div ref={composer} className="composer-row">
        <Pane options={{ lens: 'pane', sized: true }} className="composer">
          <span>Message</span>
        </Pane>
        <GlassButton
          label="Drop a bubble"
          send
          onClick={() =>
            setBubbles((list) => [
              ...list,
              { text: lines[list.length % lines.length]!, dropped: true },
            ])
          }
        >
          ↑
        </GlassButton>
      </div>
    </div>
  )
}

// Something worth bending: colour, lines and words.
function Picture() {
  return (
    <div className="picture" aria-hidden="true">
      {Array.from({ length: 30 }, (_, index) => (
        <p key={index}>
          Liquid Glass 的邊緣把後面的文字彎過去 — the edge bends what lies beneath. 0123456789
        </p>
      ))}
    </div>
  )
}

function Flat() {
  const grey = Number(query.get('grey') ?? 128)
  document.body.style.background = `rgb(${grey} ${grey} ${grey})`
  return <Pane className="flat" />
}

createRoot(document.getElementById('root')!).render(
  query.get('scene') === 'flat' ? <Flat /> : <Showcase />,
)
