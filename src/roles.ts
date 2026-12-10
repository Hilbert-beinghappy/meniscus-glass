import type { MaterialId } from './materials.js'

/*
 * What a piece of glass is for (its role), and the material each platform gives it: the
 * taxonomy of docs/controls.md as data. A control names roles, not materials; the platform it is
 * drawn for picks them. Where a platform has no such glass the role names none (no scrim dims the
 * Mac; the Mac has no lock screen to push up), and the element is not glass there.
 *
 * Measured on each platform unless said otherwise (docs/controls.md gives the source and, where
 * inferred, the reasoning): the Mac's controls inside a window are the Dock's glass with a thin
 * rim, as the package has always drawn them (window chrome over the desktop takes only a tint of
 * the wallpaper on macOS 27, so nothing finer was there to measure); a pane carrying text is
 * blurred by its short side, fitted to NSGlassEffectView. A Mac sidebar and the thumbs of its
 * segmented control, switch and slider are iOS's look instead of the Mac's own, as chosen for the
 * Mac (docs/controls.md): a sidebar a pane's glass, clearer than the Mac's all but opaque one, and
 * a thumb held iOS's lens.
 */
export type Platform = 'ios' | 'macos'
export const platforms: readonly Platform[] = ['ios', 'macos']

export const roles = {
  /**
   * A button, a toolbar's or navigation bar's item, a stepper, a capsule of controls, a pop-up
   * button (a select).
   */
  control: { ios: 'ios.app.button', macos: 'macos.button' },
  /** A round button over a wallpaper: the lock screen's flashlight and camera, a close button. */
  'control.round': { ios: 'ios.button', macos: 'macos.button' },
  /**
   * A search capsule floating over the content (iOS's in an app), or in a toolbar (the Mac's). A
   * SearchField on its own is not glass but the platform's search field; given this role, it is
   * this glass.
   */
  search: { ios: 'ios.app.search', macos: 'macos.toolbar' },
  /**
   * An input bar that is glass from end to end, its text and buttons drawn on it: a composer. A
   * text field or text area on its own is not glass but the platform's field (measured:
   * scripts/native-ab); given this role, it is this glass.
   */
  field: { ios: 'ios.app.control', macos: 'macos.pane' },
  /** A bar holding controls: a tab bar, a toolbar's group. */
  bar: { ios: 'ios.app.button', macos: 'macos.toolbar' },
  /**
   * A sidebar, beside the content or floating over it (a narrow window's). Floating on the Mac it
   * takes the thick tier (css/controls.css); on win32 and Linux it is not glass.
   */
  sidebar: { ios: 'ios.platter', macos: 'macos.pane' },
  /** A card, a widget of glass, a live activity. */
  card: { ios: 'ios.platter', macos: 'macos.pane' },
  /** A card under a section's header, barely bent. */
  'card.flat': { ios: 'ios.platter.flat', macos: 'macos.pane' },
  /** A notification. */
  notification: { ios: 'ios.platter', macos: 'macos.banner' },
  /**
   * A sheet over the page, its header and footer drawn on it. On the Mac it is no glass but the
   * window's opaque face (css/controls.css), as macOS 27's sheets are.
   */
  sheet: { ios: 'ios.sheet', macos: undefined },
  /** An alert: a sheet of this glass, its buttons across it. */
  alert: { ios: 'ios.alert', macos: 'macos.alert' },
  /**
   * A popover, a menu, a context menu; iOS's confirmation dialog. On the Mac a menu's glass with no
   * hairline (an app's, as macOS 27's are); on iOS an alert's frosted glass, a sheet's all but.
   */
  menu: { ios: 'ios.alert', macos: 'macos.menu.app' },
  /**
   * A command palette: Spotlight (σ12 measured on its 52pt bar). In a window it takes the thick
   * tier, as a sheet does.
   */
  palette: { ios: 'ios.panel', macos: 'macos.spotlight' },
  /** A tooltip, the home screen's page dots, a small capsule over a wallpaper. */
  pill: { ios: 'ios.pill', macos: 'macos.menu' },
  /** The Dock. */
  dock: { ios: 'ios.dock', macos: 'macos.dock' },
  /** A folder's tile. */
  folder: { ios: 'ios.folder', macos: 'macos.control' },
  /** A folder opened over the page. */
  'folder.open': { ios: 'ios.panel', macos: 'macos.menu' },
  /** A Control Center module. */
  module: { ios: 'ios.cc.module', macos: 'macos.cc' },
  /** A Control Center round toggle. */
  'module.button': { ios: 'ios.cc.button', macos: 'macos.cc' },
  /** A Control Center small capsule. */
  'module.capsule': { ios: 'ios.cc.button', macos: 'macos.cc.small' },
  /** The lock screen pushed up to unlock. */
  'lock.sheet': { ios: 'ios.lockSheet', macos: undefined },
  /**
   * A segmented control's thumb while held or dragged. iOS's lens on the Mac too, as chosen for it
   * (the Mac's own stay as they are, no glass).
   */
  thumb: { ios: 'ios.lens', macos: 'ios.lens' },
  /** A switch's thumb while held or dragged. iOS's lens on the Mac too, as chosen for it. */
  'thumb.switch': { ios: 'ios.switch.lens', macos: 'ios.switch.lens' },
  /**
   * A slider's thumb while held or dragged (its track stays as it is). iOS's lens on the Mac too,
   * as chosen for it.
   */
  'thumb.slider': { ios: 'ios.slider.lens', macos: 'ios.slider.lens' },
  /** The scrim under Notification Center. */
  'scrim.notifications': { ios: 'ios.scrim.nc', macos: undefined },
  /** The scrim under Control Center. */
  'scrim.controls': { ios: 'ios.scrim.cc', macos: undefined },
  /** The scrim under an opened folder. */
  'scrim.folder': { ios: 'ios.scrim.folder', macos: undefined },
  /** The dark home screen's dimmed wallpaper. */
  'scrim.wallpaper': { ios: 'ios.scrim.wallpaper', macos: undefined },
  /**
   * A control over media (a photo, a video, a map) where the media should show through: Apple's
   * clear glass, SwiftUI's `.glassEffect(.clear)`.
   */
  'control.clear': { ios: 'ios.clear', macos: 'macos.clear' },
} as const satisfies Record<string, Record<Platform, MaterialId | undefined>>
export type Role = keyof typeof roles

/** The material a platform gives a role, or none where it has no such glass. */
export const materialFor = (role: Role, platform: Platform): MaterialId | undefined =>
  roles[role][platform]
