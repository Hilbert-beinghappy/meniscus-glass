import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import { materialOf, materials } from '../src/materials.js'
import { roles } from '../src/roles.js'

/*
 * The taxonomy (docs/controls.md) and its data (src/roles.ts). Failure cases, written before the
 * data:
 *   1. the doc and the data disagree: a role in the doc's table of roles is missing from the data,
 *      or names another material on either platform ("—" for none), or a role in the data is
 *      missing from the doc;
 *   2. a role names a material that does not exist;
 *   3. a glass is left unclassified: a material that no role names and that is not one the original
 *      options lay (materialOf's `pane`, `lens` and `slider`: `macos.lens` is a host's held lens
 *      though no component's on the Mac, AppKit's staying as they are when held);
 *   4. a component is undocumented: one exported from meniscus-glass/react is not named in the
 *      API reference's usage (docs/api.md: its table of components, or for a provider, its own
 *      section).
 */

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

test('every role names a material, and every material has a role or is an original option', () => {
  const named = new Set(Object.values(roles).flatMap(({ ios, macos }) => [ios, macos]))
  for (const id of named) if (id) expect(materials, id).toHaveProperty([id])
  const options = (['pane', 'lens', 'slider'] as const).map((lens) => materialOf({ lens }))
  const unclassified = Object.entries(materials)
    .filter(
      ([id, material]) =>
        !named.has(id as never) && !options.some((option) => isDeepStrictEqual(option, material)),
    )
    .map(([id]) => id)
  expect(unclassified).toEqual([])
})

test("every component exported is in the API reference's usage", async () => {
  const read = (path: string) => readFile(new URL(path, import.meta.url), 'utf8')
  const index = await read('../src/react/index.ts'),
    reference = await read('../docs/api.md')
  // Values, not types: the PascalCase names not after `type`.
  const exported = [...index.matchAll(/(?<![\w.])(?<!type )([A-Z]\w+)(?=[,\s}])/g)].map(
    ([, name]) => name!,
  )
  const usage = reference.slice(reference.indexOf('## 用法'))
  const named = new Set([...usage.matchAll(/`(\w+)`/g)].map(([, name]) => name))
  expect(exported.filter((name) => !named.has(name))).toEqual([])
})
