/*
 * The web half of the native A/B: exports the backdrops the native window (or the iOS app) lays
 * under its controls, then captures demo/native-ab.html for every scene, theme, backdrop and state
 * of native/<platform>/layout.json at the native side's scale, and records the fonts Chromium
 * actually drew each kind of text in.
 *   node scripts/native-ab/capture-web.ts <out dir> <origin> <device scale factor> <macos|ios>
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

type Layout = {
  size: { width: number; height: number }
  scenes: {
    id: string
    slots: { id: string; web: unknown }[]
    states?: { state: string; press?: number[]; drag?: number[] }[]
  }[]
}
const [out, origin, scale, platform] = process.argv.slice(2) as [string, string, string, string]
const layout = JSON.parse(
  readFileSync(new URL(`../../native/${platform}/layout.json`, import.meta.url), 'utf8'),
) as Layout
const backdrops = ['flat', 'picture']
mkdirSync(join(out, 'backdrops'), { recursive: true })
mkdirSync(join(out, 'web'), { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: layout.size,
  deviceScaleFactor: Number(scale),
})
const open = async (parameters: Record<string, string>) => {
  await page.goto(`${origin}/native-ab.html?${new URLSearchParams({ platform, ...parameters })}`)
  await page.waitForFunction(() => (window as { ready?: boolean }).ready === true)
}
const clip = { x: 0, y: 0, ...layout.size }

for (const backdrop of backdrops) {
  await open({ scene: 'none', backdrop })
  await page.screenshot({ path: join(out, 'backdrops', `${backdrop}.png`), clip })
}
const fonts: Record<string, Record<string, number>> = {}
const frames: Record<string, number[]> = {}
for (const scene of layout.scenes)
  for (const theme of ['light', 'dark'])
    for (const backdrop of backdrops)
      for (const { state, press, drag } of [
        { state: 'base' } as NonNullable<(typeof scene)['states']>[number],
        ...(scene.states ?? []),
      ]) {
        await open({ scene: scene.id, theme, backdrop, state: press ? 'base' : state })
        const name = `${scene.id}-${theme}-${backdrop}${state === 'base' ? '' : `-${state}`}`
        // Held (and dragged) as the native app holds it: the mouse down at the same point.
        if (press) {
          await page.mouse.move(press[0]!, press[1]!)
          await page.mouse.down()
          if (drag) await page.mouse.move(drag[0]!, drag[1]!, { steps: 8 })
          await page.waitForTimeout(600)
        }
        await page.screenshot({ path: join(out, 'web', `${name}.png`), clip })
        if (press) await page.mouse.up()
        // Where an open sheet or menu lies, as the native app records its window's frame.
        const shown = await (await page.$('dialog[open], :popover-open'))?.boundingBox()
        if (shown) frames[name] = [shown.x, shown.y, shown.width, shown.height]
        if (theme !== 'light' || backdrop !== 'flat' || state !== 'base') continue
        // The fonts Chromium drew each slot's text in (the platform's, not the CSS's names).
        const client = await page.context().newCDPSession(page)
        await client.send('DOM.enable')
        await client.send('CSS.enable')
        const { root } = await client.send('DOM.getDocument', { depth: -1 })
        for (const slot of scene.slots) {
          if (!slot.web) continue
          const found = await client.send('DOM.querySelectorAll', {
            nodeId: root.nodeId,
            selector: `[data-slot="${slot.id}"] *`,
          })
          const used: Record<string, number> = {}
          for (const nodeId of found.nodeIds) {
            const { fonts: list } = await client.send('CSS.getPlatformFontsForNode', { nodeId })
            for (const font of list)
              used[font.familyName] = (used[font.familyName] ?? 0) + font.glyphCount
          }
          if (Object.keys(used).length) fonts[slot.id] = used
        }
        await client.detach()
      }
writeFileSync(join(out, 'web', 'fonts.json'), JSON.stringify(fonts, null, 1))
writeFileSync(join(out, 'web', 'frames.json'), JSON.stringify(frames, null, 1))
await browser.close()
