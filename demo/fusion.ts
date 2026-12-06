import '../css/glass.css'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import * as meniscus from '../src/index.js'
import {
  attachGlass,
  attachGlassGroup,
  setGlassEnvironment,
  type MaterialId,
} from '../src/index.js'
import { GlassGroup } from '../src/react/index.js'
import { paintBackdrop } from './backdrops.js'

/*
 * Two shapes of one glass group (attachGlassGroup; tests/fusion.spec.ts) over a synthetic backdrop
 * (backdrops.ts):
 *   material=<id>, spacing (the group's), gap (between its two members), w h r (each member's box
 *   and corner), x y (the group's place), all in pt;
 *   scene=group | singles (the same two as lone glass, attachGlass) | react (GlassGroup);
 *   label=1: an opaque label in the first member;
 *   gpu=false: drawn without GPU compositing; motion=normal: springs play.
 * A click on the group joins its two members (the second moved to 0.3 of the spacing from the
 * first) or parts them again, on the spring (GlassGroup.move).
 */
const query = new URLSearchParams(location.search),
  number = (name: string, fallback: number) => Number(query.get(name) ?? fallback)
setGlassEnvironment({
  theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  glassTint: 0.49,
  motion: query.get('motion') === 'normal' ? 'normal' : 'reduced',
  ...(query.get('gpu') === 'false' && { gpuCompositing: false }),
})
Object.assign(window, { meniscus })

const material = (query.get('material') ?? 'macos.dock') as MaterialId,
  spacing = number('spacing', 40),
  gap = number('gap', 24),
  x = number('x', 100),
  y = number('y', 100),
  w = number('w', 64),
  h = number('h', 44),
  r = number('r', 22),
  scene = query.get('scene') ?? 'group'
paintBackdrop(query, { x, y, w: 2 * w + gap, h })

const groupStyle = { left: `${x}px`, top: `${y}px`, gap: `${gap}px` },
  memberStyle = { width: `${w}px`, height: `${h}px`, borderRadius: `${r}px` }
const label = query.has('label')

if (scene === 'react') {
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  root.render(
    createElement(
      GlassGroup,
      { spacing, material, id: 'group', className: 'group', style: groupStyle },
      [0, 1].map((index) =>
        createElement(
          'div',
          { key: index, className: 'member', 'data-glass-shape': '', style: memberStyle },
          label && index === 0 ? createElement('span', { className: 'label' }, 'Aa') : null,
        ),
      ),
    ),
  )
  Object.assign(window, { unmount: () => root.unmount() })
} else {
  const group = document.createElement('div')
  group.id = 'group'
  group.className = 'group'
  Object.assign(group.style, groupStyle)
  const members = [0, 1].map((index) => {
    const member = document.createElement('div')
    member.className = 'member'
    Object.assign(member.style, memberStyle)
    if (label && index === 0) {
      const text = document.createElement('span')
      text.className = 'label'
      text.textContent = 'Aa'
      member.append(text)
    }
    if (scene === 'singles') member.dataset.glass = ''
    else member.dataset.glassShape = ''
    return member
  })
  group.append(...members)
  document.body.append(group)
  if (scene === 'singles') for (const member of members) attachGlass(member, { material })
  else {
    const glass = attachGlassGroup(group, { material, spacing }),
      apart = { x: 0, y: 0 },
      together = { x: 0.3 * spacing - gap, y: 0 }
    let joined = false
    group.addEventListener('click', () => {
      joined = !joined
      void glass.move([
        {
          element: members[1]!,
          from: joined ? apart : together,
          to: joined ? together : apart,
        },
      ])
    })
    Object.assign(window, { group: glass })
  }
  Object.assign(window, { members })
}
