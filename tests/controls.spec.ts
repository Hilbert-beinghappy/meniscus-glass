import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { materials } from '../src/materials.js'
import { roles } from '../src/roles.js'

/*
 * The taxonomy (docs/controls.md) and its data (src/roles.ts). Failure cases, written before the
 * data:
 *   1. the doc and the data disagree: a role in the doc's table of roles is missing from the data,
 *      or names another material on either platform ("—" for none), or a role in the data is
 *      missing from the doc;
 *   2. a role names a material that does not exist;
 *   3. a glass is left unclassified: a material no role names, besides the Dock re-measured on
 *      macOS 27, which a host opts into.
 */
const optIn = new Set(['macos.dock.27'])

test('the doc and the data name the same roles and materials', async () => {
  const doc = await readFile(new URL('../docs/controls.md', import.meta.url), 'utf8')
  const section = doc.slice(doc.indexOf('## 1.'), doc.indexOf('## 2.'))
  const cell = (text: string) => (text === '—' ? undefined : text.replaceAll('`', ''))
  const rows = Object.fromEntries(
    section
      .split('\n')
      .filter((line) => line.startsWith('| `'))
      .map((line) => {
        const [role, , ios, macos] = line
          .split('|')
          .slice(1)
          .map((text) => text.trim())
        return [cell(role!)!, { ios: cell(ios!), macos: cell(macos!) }]
      }),
  )
  expect(rows).toEqual(
    Object.fromEntries(
      Object.entries(roles).map(([role, { ios, macos }]) => [role, { ios, macos }]),
    ),
  )
})

test('every role names a material, and every material has a role', () => {
  const named = new Set(Object.values(roles).flatMap(({ ios, macos }) => [ios, macos]))
  for (const id of named) if (id) expect(materials, id).toHaveProperty([id])
  const unclassified = Object.keys(materials).filter(
    (id) => !named.has(id as never) && !optIn.has(id),
  )
  expect(unclassified).toEqual([])
})
