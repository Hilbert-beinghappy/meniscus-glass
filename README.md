# meniscus-glass

照着 macOS Dock 实测出来的液态玻璃，给 Chromium 和 Electron 用。包括透镜、边光、色调、指针光、按住时变透明的控件、液滴入场和 SwiftUI 式弹簧。

*Liquid glass for Chromium and Electron, measured against the macOS Dock: lens, rim, tone, pointer light, controls that clear into glass while held, a liquid drop entrance and SwiftUI-style springs.*

<table>
  <tr>
    <td width="50%"><img src="docs/images/showcase-light.png" alt="浅色"></td>
    <td width="50%"><img src="docs/images/showcase-dark.png" alt="深色"></td>
  </tr>
</table>

Meniscus（弯月面）是液体在容器边缘弯起的那道弧。这套玻璃最核心的就是边缘那一圈：它把内侧的画面压缩着镜像过来，再打上一道光。

## 它和别的"液态玻璃"有什么不同

- **样子是量出来的，不是调出来的。** 色调曲线、色彩增益和边光表（每 15° 一行、按深度分 4 列，浅色和深色各一套）都对着真实的 Dock 拟合。系统的"清透 ↔ 着色"滑块也会跟随。带文字的面板按短边定模糊量，`σ = min(20, 0.24 × 短边)`，是对着 `NSGlassEffectView` 的原生截图拟合的。
- **透镜沿内法线取样。** 用圆角矩形的距离场，边缘一圈的像素去取更深处的内容（`D(d) = 25.5·(e^(−d/4) − e^(−13/4))`），所以边缘会把内侧那条带子压缩着镜像过来。圆角附近换用更圆的法线。
- **改尺寸不重画。** 只画一块比圆角稍大的贴图，在 filter 里按九宫格拼起来。边光的混合量和加亮量装在同一张位移图的 B 和 A 通道里。位移图至少按 2x 画，并且加了抖动。
- **会校正显示器色彩空间。** 在非 sRGB 屏上，Chromium 会转换 filter 的中间结果，gamma 1.96 的屏会让整块玻璃的内容偏移约 2pt。这里把位移图的取值反算回去抵消掉。
- **分层符合 HIG。** 控件和导航用玻璃；内容层（比如气泡）只用磨砂。不动的背景只模糊一次，所以长列表也不会额外付出 backdrop-filter 的开销（`frostPicture`）。
- **降级齐全。** 关闭透明度、没有 GPU 合成、强制颜色、增强对比、减少动态效果都有对应处理。

## 限制

- **只能在 Chromium 内核里用。** `backdrop-filter: url(#svg)` 只有 Chromium 支持，Electron 和 Chrome 可以；Safari、Firefox、Tauri（macOS 上用 WKWebView）都不行。
- 色彩空间校正需要知道显示器的色彩空间。Electron 可以从主进程拿到（见下文），普通网页拿不到，会按 sRGB 处理。

## 安装

还没有发布到 npm，直接从 GitHub 安装（安装时会现场构建）：

```sh
npm install github:YuanYeYouTao/meniscus-glass#v0.1.0
```

## 用法

```tsx
import 'meniscus-glass/glass.css'
import 'meniscus-glass/controls.css' // 只在用开关、分段控件、滑块时需要
import { installGlassFilters } from 'meniscus-glass'
import { Segmented, Slider, Toggle, useGlass } from 'meniscus-glass/react'

// 页面级的 seal 和两套 Dock 色调滤镜。没有自带滤镜的玻璃（--glass-native）也会用到它们，
// 所以建议启动时就装上。attachGlass 第一次被调用时也会自动安装。
installGlassFilters()

function Sidebar() {
  // pane：Dock 的透镜、色调和边光；sized：带文字的面板，按短边定模糊量和边光
  const glass = useGlass<HTMLDivElement>({ lens: 'pane', sized: true })
  return (
    <nav ref={glass.ref} data-glass style={{ backdropFilter: 'var(--glass-regular)' }}>
      …
    </nav>
  )
}
```

不用 React 也可以：

```ts
import { attachGlass } from 'meniscus-glass'

const glass = attachGlass(element, { lens: 'pane' })
// …
glass.dispose()
```

元素需要带 `data-glass` 属性，并把 `backdrop-filter` 设成下面某一层：

| 层 | 用在哪 | 值 |
|---|---|---|
| regular | 侧栏、工具栏、输入框、卡片、按钮 | `var(--glass-regular)` |
| sheet | 浮在页面上的面板（对话框、命令面板、菜单） | `var(--glass-sheet)` |
| lens | 按住时的控件 | `var(--glass-lens)` |

### 选项

| 选项 | 说明 |
|---|---|
| `lens` | `'pane'`：Dock 的透镜，带色调和边光；`'lens'`：按住时的透明透镜，有边光，不带色调；`'slider'`：滑块按住时的拇指，不带边光和色调 |
| `sized` | 带文字的面板：模糊量按短边计算；短边超过 200pt 时视为一整块玻璃，不画边光 |
| `dockRim` | 边光用 Dock 原来的宽度，默认更细 |
| `dynamic` | 控件只在按住时变成玻璃（用 `setStrength` 控制，0 表示静止） |
| `made` | `dynamic` 玻璃的位移图按这个尺寸生成，之后随控件拉伸 |
| `drawnOnGlass` | 放在别的玻璃里面时不加自己的滤镜，并标记 `data-on-glass` |

### 环境

玻璃读取根元素 `<html>` 上的这些属性，CSS 也读同一组属性；属性一改，玻璃会跟着重绘。`setGlassEnvironment()` 可以一次写好。

| 属性 | 含义 |
|---|---|
| `data-theme` | `light` / `dark` |
| `data-glass-tint` | 系统"清透 ↔ 着色"滑块，0–1，默认 0.49 |
| `data-display-color-space` | 显示器色彩空间（Chromium 的写法），默认 sRGB |
| `data-gpu-compositing` | `false` 时不做弯曲，只保留模糊、色调和边光 |
| `data-opaque` | `true` 时完全不用玻璃 |
| `data-material` | 窗口自己的材质（改变时重绘） |
| `data-motion` | `reduced` 时停止动效，和 `prefers-reduced-motion` 一样 |
| `data-contrast` | `true` 时画出玻璃的边线 |

另外有一个 CSS 变量 `--seal`：窗口背后是系统自带的半透明材质（macOS vibrancy、Windows Mica）时，设成 `url(#meniscus-seal)`。

Electron 主进程可以这样拿到需要的值：

```ts
import { app, screen, systemPreferences } from 'electron'

const glassTint = () => {
  const value =
    process.platform === 'darwin' ? systemPreferences.getUserDefault('NSGlassTintAmount', 'string') : ''
  return value === '' || !Number.isFinite(Number(value)) ? 0.49 : Number(value)
}
const environment = (win: Electron.BrowserWindow) => ({
  glassTint: glassTint(),
  displayColorSpace: screen.getDisplayMatching(win.getBounds()).colorSpace,
  gpuCompositing: app.getGPUFeatureStatus().gpu_compositing.startsWith('enabled'),
})
```

### 其他导出

- `emerge(pane)` / `withdraw(pane)`：面板从按下的按钮里长出来，关闭时缩回去。
- `dropIn(surface, copy, options)`：气泡以液滴形式入场，尾巴随速度拉长。
- `frostPicture(image, options)`：把一张背景图按玻璃的方式模糊一次，并套上 Dock 的色调，供内容层的磨砂使用。
- `springs`、`Spring`、`sampleSpring`、`springEasing`：用 SwiftUI 的 `duration / bounce` 描述弹簧，还能采样成 CSS `linear()`。
- `useSprings`、`usePress`、`capturePointer`、`swallowDragClick`：控件动效的基础件。
- `dockTone`、`dockFilter`、`dockColour`、`dockRim`、`dockToneLayer`：Dock 的测量结果本身。

控件的样式变量（`--accent`、`--toggle-off`、`--seg-thumb` 等）在包里只给了零优先级的默认值，宿主定义的同名变量总是优先。

## 设计

算法和每个常数的来历见 [docs/design.md](docs/design.md)。

## 开发

```sh
npm install
npm run demo     # http://127.0.0.1:4179/
npm test         # Playwright：演示页 E2E 与弹簧，产物在 test-results/
npm run typecheck
npm run lint
```

## 许可证

[AGPL-3.0-only](LICENSE)
