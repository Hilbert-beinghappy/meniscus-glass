# 设计与算法

这份文档说明现在的实现。源码注释是逐行的依据；调研过程（v1–v5 原型、HIG 审计、滑块测量、拟合脚本）保留在 Yuki Desktop 的 [research/liquid-glass 分支](https://github.com/Institute-of-Agent-Life/Yuki-Desktop/tree/research/liquid-glass/docs/reports/2026-11-23-liquid-glass)。源码注释里提到的 `slider-v2.md`、`hig-audit.md` 和 WWDC25 219 的测量，都在那份报告里。

## 1. 滤镜链

每块玻璃有一个自己的 SVG filter，名字写进元素的 `--refract`，再由 CSS 层组合起来：

```
backdrop-filter: blur(σ) url(#yuki-glass-N) url(#yuki-backdrop-seal)
```

filter 内部依次做这些（`glass.ts`）：

1. **拼贴图**：`feImage` 把各块贴图拼起来，`feMerge` 合成一张 `bevel`；
2. **弯曲**：`feDisplacementMap` 用 `bevel` 的 R 通道（横向）和 G 通道（纵向）弯曲背景；
3. **补平**：0.5px 的 `feGaussianBlur` 把位移造成的阶梯接回去（位移只能按整像素移动，细线会被打断）；
4. **转到 sRGB**：非 sRGB 屏上，先把背景从显示器编码转成 sRGB（`display.ts` 的 `encodings`）；
5. **Dock 色调**：`feColorMatrix` 取亮度 Y，`feComponentTransfer` 查 `tone(Y) − g·Y + lift` 表，`feComposite` 加回 `g·C`；
6. **边光**：`out = (1 − mix)·toned + add`，mix 取自 `bevel` 的 B 通道，add 取自 A 通道；
7. **裁切**：用背景自身的 alpha 裁切，背后什么都没有的地方保持透明；
8. **转回显示器编码**。

没有 GPU 合成时（`data-gpu-compositing="false"`），去掉第 2、3 步，保留模糊、色调和边光。

## 2. Dock 的色调（`dock.ts`）

背景先模糊 2pt，然后每个通道 `C → tone(Y) + g·(C − Y)`，其中 Y 是 Rec.709 亮度（直接在编码值上算）：

- 浅色：`tone(Y) = 48.4 + 0.695·Y`，`g = 1.2`
- 深色：`tone(Y) = 11 + 0.919·Y − 0.000992·Y²`，`g = 1.08`；系统滑块拉到"着色"（`NSGlassTintAmount` → 1）时，趋向 `34 + 0.32·Y`

玻璃上不叠任何 tint、填充、描边或阴影，颜色全部来自滤镜。

`dockToneLayer` 把这条曲线在页面底色处的切线换算成一层 `rgb(level / cover)`，给没有自己滤镜的东西（比如气泡里的图案副本）用。

## 3. 透镜（`lens.ts`）

透镜只依赖两样东西：到边缘的距离 d，和边缘的方向。深度为 d 的像素去取沿内法线再往里 D(d) 处的内容：

| 透镜 | D(d) | 用在 |
|---|---|---|
| `pane` | `25.5·(e^(−d/4) − e^(−13/4))`，13pt 以内 | 面板、按钮（Dock 的测量） |
| `lens` | `2.16·w·(1 − d/w)^4`，`w = max(3, 0.19·r)` | 按住时的开关、分段控件 |
| `slider` | `6·w·(1 − d/w)^0.5`，`w = max(1, 0.1·r)` | 按住时的滑块拇指 |

圆角附近，法线按一个更圆的形状计算（pane 用 1.4 倍半径），弯曲才不会在圆角处折出棱角。

**九宫格切片**：直边上每一处的透镜都一样，所以只画一块边长 `2·border + 1` 的贴图（`border` 略大于圆角半径和透镜宽度），切成角、边、中心九块；改尺寸时只移动这几块，不重画。贴图按至少 2x 绘制，并加了确定性的抖动，避免 8 位精度在边缘出现虚线环。

**一张贴图装四样东西**：R、G 装位移，B 装边光的混合量（`0.25 + mix`，可以小于 0），A 装边光的加亮量（`128 + add`，任何色彩管理都不会改动 alpha）。

贴图要等解码完成才挂上去，否则慢机器会闪一下暗边（空贴图的加亮量是 −128）。

## 4. 边光（`dock.ts` 的 `dockRim`）

`out = (1 − a)·toned + c`，R、G、B 三个通道相同，所以边光保留内侧的颜色。a 和 c 按两个量查表：法线和竖直方向的夹角（每 15° 一行），以及深度（0.5、1.5、2.5、3.5pt 各一列），表格之间线性插值，4.5pt 以外为 0。

- 顶边和底边：深色以滤色方式提亮（最外一点在黑底上 +76，底越亮加得越少），浅色 +65；
- 左右两侧：向黑色混合，深色 36%，浅色 26%。

默认比 Dock 画得细：最亮那一带只有一个设备像素，尾巴在 28pt 以下的控件上压到 Dock 的 0.15，48pt 以上压到 0.45。`dockRim: true` 用 Dock 原来的宽度。

**指针光**（`rim-light.ts`）：整页只有一个 `pointermove` 监听，每帧先统一读所有边框的位置，再只给指针 120px 以内的那几块写 `--pointer-x/y`。CSS 在边框最外一个像素上叠一层白色 0.1、半径 100px 的径向渐变。

## 5. 显示器色彩空间（`display.ts`）

在非 sRGB 屏上，Chromium 把每个 filter primitive 的输出当作 sRGB，转换到显示器色彩空间后，才交给下一个 primitive。对位移图来说，这会改变每个像素的取样位置：gamma 1.961 的屏上，0.5 会读成 0.456，整块玻璃的内容偏移约 2pt。

`mapValues` 根据显示器的原色、白点和传输函数，反算出"转换之后正好是想要的值"的输入，写进贴图。色调则先把背景转到 sRGB（Dock 是在 sRGB 下测量的），算完再转回去。

## 6. 模糊量

带文字的面板（`sized`）按短边定模糊量：`σ = min(20, 0.24 × 短边)` pt。这是对着 `NSGlassEffectView` 在同一组图片上的截图拟合的：短边 42pt（输入框）是 10pt，148pt（气泡）和 245pt（侧栏）是 20pt。其他玻璃都用 Dock 的 2pt。

## 7. seal（`filters.ts`）

backdrop-filter 的结果是叠加在下层之上，而不是替换下层。如果背后是系统的半透明材质，模糊后的背景本身就是半透明的，清晰的内容会从里面透出来。seal 把 alpha 乘 8：只要有一点覆盖就变成不透明，完全透明的地方保持透明，系统材质仍然能从没有画东西的地方透出来。

## 8. 动效

- **弹簧**（`spring.ts`）：按 SwiftUI 的 `duration / bounce` 描述，`k = (2π / duration)²`，`ζ = 1 − bounce`；用 240Hz 的步长积分。`springEasing` 把整条轨迹采样成 CSS `linear()`，让 CSS 过渡和 JS 走同一条弹簧。
- **出现**：一块面板第一次变成玻璃时，弯曲强度沿 `emerge` 弹簧从 0 升到 1。
- **按住**：`dynamic` 控件静止时不是玻璃；按下时 `setStrength` 从 0 升起，变成透明透镜，松开后回到原来的样子。位移图只按第一次的尺寸生成一次，之后随控件拉伸。
- **emerge / withdraw**：面板从刚按下的按钮里长出来，每一帧都是一个正常的圆角矩形（半径按两个轴各自的缩放分别换算）；关闭时面板立刻关掉，由一块空的、inert 的副本缩回按钮里。
- **液滴**（`drop.ts`）：气泡从角上的一小滴长成完整形状，整个过程由一条弹簧驱动，并逐帧采样，保留速度。尾巴长度和当前速度成正比；圆角中段被平滑地拉出去，起止处斜率为 0，两侧再收窄。

## 9. 内容层的磨砂（`frost.ts`）

HIG 不把 Liquid Glass 用在内容层。气泡和内容块是磨砂：不动的背景只模糊一次，套上 Dock 的色调；每块磨砂用 `background-attachment: fixed` 显示这份副本，和窗口对齐。这样没有一块内容需要 backdrop-filter，长列表和短列表的开销一样。

## 10. 降级

| 条件 | 表现 |
|---|---|
| `data-opaque="true"` | 不用玻璃，`backdrop-filter: none` |
| `data-gpu-compositing="false"` | 不弯曲、没有指针光，保留模糊、色调和边光 |
| `data-contrast="true"` | 画出边线 |
| `forced-colors` | 由宿主处理 |
| 减少动态效果 | 弹簧直接跳到终点，出现和液滴动画都不播放 |
