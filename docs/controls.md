# 控件分类

每种控件由几块玻璃组成，每块玻璃有一个**角色**（它是干什么的），平台按角色给它材质。组件只写角色，不写材质；换平台只换角色到材质的这张表。第 1 节的表就是 `src/roles.ts` 的数据，`tests/controls.spec.ts` 逐行核对两者一致。

来源一栏：**实测**指在已知背景上逐像素拟合（iOS 26 在 3x 上，macOS 27 在 1x 上，方法和残差见各材质的注释与 README 的材质表）；**推断**写明依据。数字一律是 pt 和 8 位 sRGB 色阶。

## 1. 角色与材质

| 角色 | 用在 | iOS | macOS | 来源 |
|---|---|---|---|---|
| `control` | 按钮、工具栏和导航栏的项、步进器、一组控件的胶囊 | `ios.app.control` | `macos.control` | iOS 实测（App 里的导航按钮：+9，一圈 +12 的淡边光）；macOS 推断：窗口里的控件在 macOS 27 上不取桌面（只随壁纸整体着色），量不到更细的，沿用包里一直画的 Dock 玻璃、细边光 |
| `control.round` | 浮在壁纸上的圆按钮：锁屏的手电筒和相机、关闭按钮 | `ios.button` | `macos.control` | iOS 实测（锁屏，λ 2.9）；macOS 推断，同 `control` |
| `search` | 搜索框 | `ios.app.search` | `macos.control` | iOS 实测（App 的搜索框，45° 和 225° 最亮）；macOS 推断，同 `control` |
| `field` | 文本框 | `ios.app.control` | `macos.pane` | iOS 推断：与搜索框同族，但没有方向性边光（只有搜索框量到了）；macOS 实测（按短边定模糊，42pt 的输入框是 10pt，对着 NSGlassEffectView 拟合） |
| `bar` | 标签栏、工具栏里的一组控件 | `ios.app.control` | `macos.control` | 推断：iOS 26 的标签栏是一条浮起的胶囊，与 App 的导航按钮同族；macOS 的工具栏分组同 `control` |
| `sidebar` | 侧栏 | `ios.platter` | `macos.pane` | macOS 实测（245pt 宽的侧栏 20pt 模糊）；iOS 推断：带文字的一大块玻璃，最近的是平台 |
| `card` | 卡片、玻璃小组件、实时活动 | `ios.platter` | `macos.pane` | iOS 实测（锁屏的通知和实时活动）；macOS 实测（148pt 的气泡 20pt 模糊） |
| `card.flat` | 分组标题下的平台 | `ios.platter.flat` | `macos.pane` | iOS 实测（A 2.25，边光 0.4 倍）；macOS 同 `card` |
| `notification` | 通知 | `ios.platter` | `macos.banner` | 都是实测（iOS 锁屏和通知中心；macOS 通知横幅） |
| `sheet` | sheet、浮在页面上的面板 | `ios.panel` | `macos.pane` | iOS 实测（打开的文件夹面板，中等置信度）；macOS 实测（面板按短边定模糊） |
| `menu` | 菜单、右键菜单、popover | `ios.panel` | `macos.menu` | macOS 实测（右键菜单、Apple 菜单）；iOS 推断：iOS 的菜单从按钮里长出来，与打开的文件夹面板同族 |
| `palette` | 命令面板（Spotlight） | `ios.panel` | `macos.spotlight` | macOS 实测（色调与菜单逐项相同，阴影更深）；iOS 推断，同 `menu` |
| `pill` | 主屏的页码点、搜索胶囊、tooltip | `ios.pill` | `macos.menu` | iOS 实测（主屏）；macOS 实测（Dock 的 tooltip，低置信度：浅色与菜单相同） |
| `dock` | Dock | `ios.dock` | `macos.dock` | 都是实测；macOS 另有重新量的 `macos.dock.27` 可选用 |
| `folder` | 文件夹的图块 | `ios.folder` | `macos.control` | iOS 实测（主屏）；macOS 推断：macOS 没有这种玻璃图块，按一块控件画 |
| `folder.open` | 打开的文件夹 | `ios.panel` | `macos.menu` | iOS 实测；macOS 推断：Dock 里的文件夹打开成一张菜单式的面板 |
| `module` | 控制中心的大模块 | `ios.cc.module` | `macos.cc` | 都是实测 |
| `module.button` | 控制中心的圆开关 | `ios.cc.button` | `macos.cc` | 都是实测（macOS 的 64pt 圆与模块是同一种玻璃） |
| `module.capsule` | 控制中心的小胶囊 | `ios.cc.button` | `macos.cc.small` | macOS 实测（24pt 高的胶囊，斜面更薄）；iOS 推断：同开关 |
| `lock.sheet` | 上滑解锁时的锁屏 | `ios.lockSheet` | — | iOS 实测；macOS 没有 |
| `thumb` | 按住或拖动时的拇指：开关、分段控件 | `ios.lens` | `macos.lens` | iOS 实测（拖动的选择透镜：0.81 倍缩小、色散、+145 的边光和内侧暗线）；macOS 沿用原来的按住透镜，没有色散（macOS 上任何玻璃都没有） |
| `thumb.slider` | 按住或拖动时的滑块拇指，以及这时鼓起来接住它的轨道 | `ios.lens` | `macos.slider` | iOS 推断：与开关、分段控件的拇指是同一种"升起的透镜"（WWDC25 219）；macOS 沿用原来的滑块透镜；轨道和拇指融合是设计取舍，不是实测 |
| `scrim.notifications` | 通知中心下面的底 | `ios.scrim.nc` | — | iOS 实测（只变暗 ×0.448，不模糊）；macOS 的通知中心不压暗桌面 |
| `scrim.controls` | 控制中心下面的底 | `ios.scrim.cc` | — | iOS 实测（模糊 8，`0.40·X + 10`）；macOS 的控制中心浮在桌面上，没有底 |
| `scrim.folder` | 打开文件夹时的底 | `ios.scrim.folder` | — | iOS 实测（模糊 8.75，`0.78·X + 9.5`） |
| `scrim.wallpaper` | 深色主屏的壁纸 | `ios.scrim.wallpaper` | — | iOS 实测（`0.69·X + 15`） |

"—" 表示这个平台没有这种玻璃，元素不是玻璃（不加滤镜）。不是玻璃的东西不在表里：macOS 的菜单栏（随内容变化的易读性遮罩，不模糊）、桌面小组件（不透明）、窗口外框（只随壁纸整体着色）；iOS 锁屏的小组件圆（着色模糊，没有边光）和不透明小组件。

## 2. 控件与状态

每种控件由哪些角色组成，在五种状态下各是什么样子。状态：**静止**、**按下**（指针或手指刚按下，还没动）、**按住拖动**、**禁用**、**选中**（开着、被选中的那一项）。每一行在 `meniscus-glass/react` 里有对应的组件（README 的组件表），尺寸按平台写在 `css/controls.css`，推断的尺寸在注释里注明；两个平台放在一起的样子见 `demo/gallery.html`。

| 控件 | 部件 → 角色 | 静止 | 按下 | 按住拖动 | 禁用 | 选中 | 来源 |
|---|---|---|---|---|---|---|---|
| 圆按钮 | 按钮 → `control.round`（壁纸上）或 `control`（App 里） | 玻璃 | 玻璃不变；按钮鼓起（紧凑的 1.08 倍，触摸 1.1 倍），按住的地方一团光，被指针拉过去一点 | 同按下，跟着指针拉长 | 内容 40% 不透明，玻璃不变 | — | 静止实测；按下沿用包里的 `usePress`（WWDC25 219 的"按下时从指尖亮起"，推断） |
| 胶囊按钮 | 按钮 → `control` | 玻璃 | 同上（1.03 倍，触摸 1.05 倍） | 同上 | 同上 | 内容换成强调色 | 静止 iOS 实测（92×44 的胶囊）；其余推断 |
| 工具栏按钮 | 按钮 → `control`；一组按钮 → `bar` | 玻璃；一组按钮共用一块胶囊 | 同胶囊按钮 | 同上 | 同上 | 按钮里垫一块强调色 | 推断：iOS 26 和 macOS 26 的工具栏把按钮分组放进胶囊 |
| 开关 | 轨道不是玻璃（填色）；拇指静止是白色实心，按住 → `thumb` | 白色拇指，关时灰轨道，开时强调色 | 拇指变成透明的透镜并变宽（18 → 24pt） | 透镜跟着拖动；iOS 上缩小 0.81 倍、红蓝分开 | 整体 40% 不透明，不能按 | 轨道强调色 | 按住 iOS 实测（`ios.lens`）；拇指的尺寸与弹簧沿用包里的开关（hig-audit） |
| 分段控件 | 轨道不是玻璃；选中块静止 → iOS 白色实心块、macOS Dock 色调的浮起块；按住 → `thumb` | 选中块在选中的那一项下面 | 选中块变成透镜，略放大（1.04 × 1.08） | 透镜跟着拖动，越过两端有阻尼；松开落到最近的一项 | 不能按 | 文字变成主色 | iOS 实测（轨道是填色 +23，选中块不透明白 [235,234,239]、一圈 +16，拖动的选择透镜）；macOS 沿用包里的 |
| 滑块 | 轨道静止时是填色，强调色填到拇指中心；拇指静止是白色实心，按住 → `thumb.slider`，轨道也变成 `thumb.slider` 的玻璃，和拇指融合（spacing 12） | 白色拇指，轨道不是玻璃 | 拇指变大（24×20 → 37×33）并变成透镜；轨道随拇指变清成玻璃，在拇指两侧鼓起来接住它 | 透镜跟着拖动，拖快了沿方向拉长，越过两端有阻尼；鼓起的颈部跟着拇指走，到两端时和轨道的端头连成一块 | 40% 不透明 | — | 沿用包里的滑块（slider-v2 的测量）；iOS 的按住透镜推断同开关；轨道融合是设计取舍（design.md 第 13 节） |
| 步进器 | 整个胶囊 → `control`，中间一条分隔 | 玻璃 | 按下的那一半垫一层光 | — | 到头的那一半 40% 不透明 | — | 推断：iOS 26 的步进器是一条玻璃胶囊 |
| 搜索框 | 框 → `search` | 玻璃 | — | — | 内容 40% 不透明 | 获得焦点时出现插入点 | iOS 实测（346×48 的胶囊）；macOS 推断 |
| 文本框 | 框 → `field` | 玻璃 | — | — | 同上 | 同上 | iOS 推断；macOS 实测（按短边定模糊） |
| 标签栏（iOS） | 栏 → `bar`；选中项的块是填色；拖动 → `thumb` | 一条浮起的胶囊，选中项垫一块 | 按下的项鼓起 | 选中块变成透镜跟着手指（同分段控件） | — | 选中项强调色 | 推断：iOS 26 的标签栏，选择块的行为与分段控件相同 |
| 工具栏 / 导航栏 | 栏本身不是玻璃（内容从下面滚过）；按钮和按钮组 → `control` / `bar` | 按钮浮在内容上 | 同按钮 | — | 同按钮 | 同按钮 | iOS 实测（导航按钮）；macOS 推断（窗口外框不取桌面） |
| 侧栏（macOS） | 侧栏 → `sidebar` | 一块按短边模糊的玻璃，浮在窗口里 | — | — | — | 选中的行垫一层填色 | macOS 实测（NSGlassEffectView） |
| 卡片 / 平台 | 卡片 → `card`；分组标题下 → `card.flat` | 玻璃 | — | 移动时与静止相同（不模糊、不变形） | — | — | 实测：移动中的平台与静止的同一种玻璃，速度 120pt/s 以内模糊差不到 0.1pt |
| 通知 / 横幅 | 通知 → `notification` | 玻璃；macOS 的浅色外面一道描边、深色下面淡阴影 | — | 同卡片 | — | — | 都是实测 |
| sheet / 面板 / popover | sheet → `sheet`；popover → `menu` | 玻璃；iOS 的面板四周都有边光，上方最亮 | — | — | — | — | iOS 实测（面板）；macOS 实测（面板、菜单） |
| 菜单与右键菜单（macOS） | 菜单 → `menu` | 玻璃，外面一像素近黑描边，下面阴影；深色色调会转折（亮背景反而暗） | 指着的项垫一层强调色 | — | 项 40% 不透明 | 同按下 | 实测 |
| Spotlight 式命令面板 | 面板 → `palette`；输入框不再另加玻璃（画在面板上） | 同菜单，阴影更深 | — | — | — | 选中的结果垫一层填色 | macOS 实测；iOS 推断 |
| Dock | 栏 → `dock` | 玻璃 | — | — | — | — | 都是实测 |
| 主屏文件夹 | 图块 → `folder`；打开 → `folder.open` 在 `scrim.folder` 上，从图块里长出来 | 图块是玻璃 | — | — | — | 打开的面板 | iOS 实测（图块、面板和底） |
| 控制中心 | 模块 → `module`；圆开关 → `module.button`；小胶囊 → `module.capsule`；iOS 下面是 `scrim.controls`，macOS 没有底 | 玻璃；iOS 的边光是两瓣，随设备倾角转（72°–89°） | — | 滑块的填色是不透明白，跟着胶囊的轮廓 | — | 开着的圆开关是白色 ≈250，仍带一半背景的色相；macOS 同 | 都是实测（iOS 的光源角度随倾角，量到两种：72° 和 89°） |
| 锁屏上滑 | 整屏 → `lock.sheet` | — | — | 跟着手指往上推：宽斜面、静止时就有色散 | — | — | iOS 实测 |
| scrim | 通知中心 → `scrim.notifications`；控制中心 → `scrim.controls`；文件夹 → `scrim.folder`；深色主屏 → `scrim.wallpaper` | 铺满一整面，不弯曲、没有边光 | — | — | — | — | iOS 实测；macOS 没有 |
| 页码点 / 搜索胶囊 / tooltip | → `pill` | 玻璃 | — | — | — | 当前页的点更亮（填色） | iOS 实测；macOS 的 tooltip 实测（低置信度） |

按住的拇指在 iOS 上换成 `ios.lens`（缩小 0.81 倍，红蓝分开：左上和右下偏蓝、左下和右上偏黄），在 macOS 上换成 `macos.lens` / `macos.slider`（任何地方都没有色散，实测红蓝与绿相差不到 0.3px）。

## 3. 动效

| 动效 | 规律 | 来源 |
|---|---|---|
| 移动的玻璃 | 与静止的相同：不加运动模糊、不变形、边光不变 | iOS 实测（通知中心滚动，120pt/s 以内） |
| scrim 出现和消失 | 按时间的临界阻尼弹簧，`p = 1 − (1 + u/τ)·e^(−u/τ)`，τ 0.24s（与手指无关）；即 `springs.scrim`：duration 2π·τ、bounce 0，`Scrim` 的透明度沿它变化 | iOS 实测（通知中心变暗；收起时 τ 0.15–0.25s） |
| 列表项从底部进入 | 从上一项下面滑出（在它下层），不淡入，按位置缩放：内容中心进入底部堆叠前的最后 45pt 里，从 1 线性降到 0.87（`stacked`，`NotificationList`） | iOS 实测（通知中心的底部堆叠） |
| 标题和关闭按钮 | 随移动距离淡入：24pt 内透明度 0.22 → 1，模糊 3 → 0（`revealed`）；透明度和模糊加在标题和按钮各自身上，不加在包住它们的元素上，按钮的玻璃才看得到页面 | iOS 实测（"通知中心"标题和 ✕）；两端之间按线性是推断 |
| 控制中心的光 | 光源角度跟着设备倾角（桌面上跟着指针），72°–89°（`followTilt`）：侧倾 gamma −45° → +45° 线性对应 72° → 89°，没有倾角时按指针在窗口里的横向位置；只对边光带光源角度的材质起作用（iOS 的 `module`、`module.button`、`module.capsule`；macOS 的边光是表，不转） | iOS 实测两种角度；倾角和指针到角度的对应是推断 |
| 按下 | 弹簧鼓起和一团光（`usePress`） | 沿用包里的 |
| 面板出现 | 弯曲强度沿弹簧从 0 升到 1（`materialise`），面板从按钮里长出来（`emerge`） | 沿用包里的（WWDC25 219："不是淡入，而是逐渐调节弯曲和透镜"） |
