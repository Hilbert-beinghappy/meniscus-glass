import AppKit
import SwiftUI

/*
 * The Mac's own controls, laid out as native/macos/layout.json lays them, over the same backdrop
 * PNG the web page paints, and captured window by window (screencapture -l): the native half of the
 * A/B (scripts/native-ab/run.sh).
 *
 *   native-ab <layout.json> <backdrop dir> <out dir>
 *
 * Every scene is drawn in each theme (NSApp.appearance) over each backdrop (each PNG in
 * <backdrop dir>, rendered at the display's scale), then its states (a sheet, an alert, an open
 * menu, a control held or dragged by events sent to the window alone). The window is a key,
 * non-activating panel ordered behind every other window: key so the controls draw active (an
 * inactive window greys the accent), behind so nothing of the owner's screen is covered; the
 * capture reads the window's own image. An open menu is a window of its own over the screen, so
 * for it the panel is raised for a moment. The captures and where each window lay are written to
 * <out dir>/manifest.json.
 */

let arguments = CommandLine.arguments
let layout = try! JSONSerialization.jsonObject(
  with: Data(contentsOf: URL(fileURLWithPath: arguments[1]))) as! [String: Any]
let backdropDirectory = URL(fileURLWithPath: arguments[2])
let outDirectory = URL(fileURLWithPath: arguments[3])
let size = layout["size"] as! [String: Double]
let width = size["width"]!, height = size["height"]!
let scenes = layout["scenes"] as! [[String: Any]]
let backdrops = try! FileManager.default.contentsOfDirectory(atPath: backdropDirectory.path)
  .filter { $0.hasSuffix(".png") }.sorted().map { String($0.dropLast(4)) }

final class Panel: NSPanel {
  override var canBecomeKey: Bool { true }
  override var canBecomeMain: Bool { true }
}

func backdropImage(_ name: String) -> NSImage {
  let image = NSImage(contentsOf: backdropDirectory.appendingPathComponent("\(name).png"))!
  // Drawn pixel for pixel: the PNG was rendered at the display's scale.
  let rep = image.representations[0], scale = NSScreen.main!.backingScaleFactor
  image.size = NSSize(width: Double(rep.pixelsWide) / scale, height: Double(rep.pixelsHigh) / scale)
  return image
}

// MARK: Controls

struct Slot: View {
  let spec: [String: Any]
  var body: some View {
    let native = spec["native"] as! [String: Any]
    control(native)
      .disabled(native["disabled"] as? Bool ?? false)
      .frame(width: spec["w"] as! Double, height: spec["h"] as! Double)
      .offset(x: spec["x"] as! Double, y: spec["y"] as! Double)
  }
}

func controlSize(_ name: String?) -> ControlSize {
  switch name {
  case "mini": .mini
  case "small": .small
  case "large": .large
  case "extraLarge": .extraLarge
  default: .regular
  }
}

@ViewBuilder func button(_ p: [String: Any]) -> some View {
  let label = p["label"] as? String ?? "Button"
  let base = Button(label, role: p["role"] as? String == "destructive" ? .destructive : nil) {}
  switch p["style"] as? String {
  case "glass": base.buttonStyle(.glass)
  case "glassProminent": base.buttonStyle(.glassProminent)
  case "bordered": base.buttonStyle(.bordered)
  case "borderedProminent": base.buttonStyle(.borderedProminent)
  default: base.buttonStyle(.plain)
  }
}

struct SearchField: NSViewRepresentable {
  let placeholder: String
  func makeNSView(context: Context) -> NSSearchField {
    let field = NSSearchField()
    field.placeholderString = placeholder
    field.focusRingType = .none
    field.refusesFirstResponder = true
    return field
  }
  func updateNSView(_ view: NSSearchField, context: Context) {}
}

struct Fusion: View {
  let p: [String: Any]
  var body: some View {
    let size = p["size"] as! Double
    GlassEffectContainer(spacing: p["spacing"] as! Double) {
      HStack(spacing: p["gap"] as! Double) {
        Circle().fill(.clear).frame(width: size, height: size).glassEffect(.regular, in: .circle)
        Circle().fill(.clear).frame(width: size, height: size).glassEffect(.regular, in: .circle)
      }
    }
  }
}

@ViewBuilder func glassPanel(_ p: [String: Any]) -> some View {
  let glass: Glass = p["variant"] as? String == "clear" ? .clear : .regular
  let content = Text(p["label"] as? String ?? "")
    .frame(width: p["width"] as! Double, height: p["height"] as! Double)
  switch p["shape"] as? String {
  case "capsule": content.glassEffect(glass, in: .capsule)
  case "circle": content.glassEffect(glass, in: .circle)
  default: content.glassEffect(glass, in: .rect(cornerRadius: p["radius"] as! Double))
  }
}

// Bindings are constants: the Command Line Tools ship no SwiftUI macro plugin for @State.
struct Settings: View {
  var body: some View {
    Form {
      Section("Section") {
        Toggle("Notifications", isOn: .constant(true))
        Picker("Sound", selection: .constant(0)) {
          Text("Glass").tag(0)
          Text("Ping").tag(1)
        }
        LabeledContent("Version", value: "1.0")
      }
    }
    .formStyle(.grouped)
    .scrollContentBackground(.hidden)
    .scrollDisabled(true)
  }
}

@ViewBuilder func control(_ p: [String: Any]) -> some View {
  let width = (p["width"] as? Double).map { CGFloat($0) }
  switch p["control"] as! String {
  case "button":
    button(p).controlSize(controlSize(p["size"] as? String)).fixedSize()
  case "toggle":
    if p["style"] as? String == "checkbox" {
      Toggle(p["label"] as? String ?? "", isOn: .constant(p["on"] as! Bool))
        .toggleStyle(.checkbox).fixedSize()
    } else {
      Toggle("", isOn: .constant(p["on"] as! Bool)).toggleStyle(.switch).labelsHidden()
        .fixedSize()
    }
  case "stepper":
    if let label = p["label"] as? String {
      Stepper(label, value: .constant(p["value"] as! Int)).fixedSize()
    } else {
      Stepper("", value: .constant(p["value"] as! Int)).labelsHidden().fixedSize()
    }
  case "slider":
    Slider(value: .constant(p["value"] as! Double)).frame(width: width)
  case "segmented":
    Picker("", selection: .constant(p["selected"] as! Int)) {
      ForEach(Array((p["items"] as! [String]).enumerated()), id: \.offset) { Text($1).tag($0) }
    }.pickerStyle(.segmented).labelsHidden().fixedSize()
  case "popup":
    Picker("", selection: .constant(p["selected"] as! Int)) {
      ForEach(Array((p["items"] as! [String]).enumerated()), id: \.offset) { Text($1).tag($0) }
    }.pickerStyle(.menu).labelsHidden().fixedSize()
  case "textfield":
    let field = TextField(p["placeholder"] as? String ?? "", text: .constant(p["text"] as! String))
      .frame(width: width)
    if p["style"] as? String == "roundedBorder" {
      field.textFieldStyle(.roundedBorder)
    } else {
      field
    }
  case "searchfield":
    SearchField(placeholder: p["placeholder"] as! String).frame(width: width)
  case "disclosure":
    DisclosureGroup(p["label"] as! String, isExpanded: .constant(p["open"] as! Bool)) {
      Text(p["content"] as? String ?? "")
    }.frame(width: 160)
  case "text":
    Text(p["text"] as! String).fixedSize()
  case "glass":
    glassPanel(p)
  case "fusion":
    Fusion(p: p)
  case "form":
    Settings().frame(width: width)
  default:
    EmptyView()
  }
}

struct Scene: View {
  let scene: [String: Any]
  let backdrop: NSImage
  var body: some View {
    ZStack(alignment: .topLeading) {
      Image(nsImage: backdrop).interpolation(.none)
      ForEach(Array((scene["slots"] as! [[String: Any]]).enumerated()), id: \.offset) {
        Slot(spec: $1)
      }
    }
    .frame(width: width, height: height, alignment: .topLeading)
  }
}

// MARK: The window's chrome: a sidebar, a toolbar, a sheet, an alert

final class ChromeState: ObservableObject {
  @Published var sheet = false
  @Published var alert = false
}

struct Chrome: View {
  let backdrop: NSImage
  @ObservedObject var state: ChromeState
  var body: some View {
    NavigationSplitView {
      List(
        ["Inbox", "Drafts", "Sent", "Archive", "Trash"], id: \.self, selection: .constant("Inbox")
      ) {
        Label($0, systemImage: "tray")
      }
      .navigationSplitViewColumnWidth(220)
    } detail: {
      Color.clear
    }
    .background(alignment: .topLeading) {
      Image(nsImage: backdrop).interpolation(.none).ignoresSafeArea()
    }
    .navigationTitle("Mail")
    .toolbar {
      ToolbarItemGroup {
        Button("Compose", systemImage: "square.and.pencil") {}
        Button("Share", systemImage: "square.and.arrow.up") {}
      }
      ToolbarItem {
        Button("Delete", systemImage: "trash") {}
      }
    }
    .searchable(text: .constant(""))
    .sheet(isPresented: $state.sheet) {
      VStack(alignment: .leading, spacing: 12) {
        Text("Sheet title").font(.headline)
        Text("A sheet over the window, its buttons at the end.")
        HStack {
          Spacer()
          Button("Cancel") {}
          Button("OK") {}.buttonStyle(.borderedProminent)
        }
      }
      .padding(20)
      .frame(width: 360)
    }
    .alert("Alert title", isPresented: $state.alert) {
      Button("Cancel", role: .cancel) {}
      Button("OK") {}
    } message: {
      Text("An alert's message.")
    }
  }
}

// MARK: Capture

struct Shot: Encodable {
  let file: String
  let scene: String
  let theme: String
  let backdrop: String
  let state: String
  // The capture's windows, each placed relative to the main window's top-left in points.
  let windows: [Placed]
  // Where the sheet, alert or menu of this state lies, the same way: x, y, width, height.
  let frame: [Double]?
}
struct Placed: Encodable {
  let file: String
  let x: Double
  let y: Double
  let width: Double
  let height: Double
}

func bounds(_ id: CGWindowID) -> CGRect {
  let list = CGWindowListCopyWindowInfo(.optionIncludingWindow, id) as! [[String: Any]]
  return CGRect(dictionaryRepresentation: list[0][kCGWindowBounds as String] as! CFDictionary)!
}

func ownWindows() -> [(CGWindowID, Int, CGRect)] {
  let list =
    CGWindowListCopyWindowInfo(.optionOnScreenOnly, kCGNullWindowID) as! [[String: Any]]
  return list.filter { $0[kCGWindowOwnerPID as String] as! Int32 == getpid() }.map {
    (
      $0[kCGWindowNumber as String] as! CGWindowID, $0[kCGWindowLayer as String] as! Int,
      CGRect(dictionaryRepresentation: $0[kCGWindowBounds as String] as! CFDictionary)!
    )
  }
}

func screencapture(_ target: [String], _ file: String) {
  let process = Process()
  process.executableURL = URL(fileURLWithPath: "/usr/sbin/screencapture")
  process.arguments = ["-x", "-o"] + target + [outDirectory.appendingPathComponent(file).path]
  try! process.run()
  process.waitUntilExit()
  precondition(
    process.terminationStatus == 0,
    "screencapture failed for \(target): grant Screen Recording to the terminal running this")
}

func place(_ id: CGWindowID, _ file: String, relativeTo main: CGRect) -> Placed {
  let frame = bounds(id)
  return Placed(
    file: file, x: frame.minX - main.minX, y: frame.minY - main.minY, width: frame.width,
    height: frame.height)
}

/*
 * Captures a window (a sheet attached to it is drawn into its image), and an open menu over it.
 * A menu's window cannot be read by its id ("could not create image from window"), so it is read
 * from the screen by its bounds, where it lies over the raised panel and nothing else. Synchronous
 * and free of the main actor: an open menu holds the main thread.
 */
func capture(_ main: CGWindowID, menus: [CGRect] = [], name: String) -> [Placed] {
  let frame = bounds(main)
  screencapture(["-l", String(main)], "\(name).png")
  var placed = [place(main, "\(name).png", relativeTo: frame)]
  for (index, rect) in menus.enumerated() {
    let file = "\(name).\(index + 1).png"
    screencapture(
      ["-R", "\(Int(rect.minX)),\(Int(rect.minY)),\(Int(rect.width)),\(Int(rect.height))"], file)
    placed.append(
      Placed(
        file: file, x: rect.minX - frame.minX, y: rect.minY - frame.minY, width: rect.width,
        height: rect.height))
  }
  return placed
}

func settle(_ seconds: Double = 0.9) async {
  try? await Task.sleep(for: .seconds(seconds))
}

@MainActor func makePanel(titled: Bool) -> Panel {
  let style: NSWindow.StyleMask =
    titled
    ? [.titled, .fullSizeContentView, .nonactivatingPanel, .closable, .miniaturizable, .resizable]
    : [.borderless, .nonactivatingPanel]
  let panel = Panel(
    contentRect: NSRect(x: 80, y: 80, width: width, height: height), styleMask: style,
    backing: .buffered, defer: false)
  panel.isFloatingPanel = false
  panel.hidesOnDeactivate = false
  panel.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopIconWindow)) + 1)
  panel.collectionBehavior = [.canJoinAllSpaces, .ignoresCycle]
  return panel
}

// Opens `menu` at `point` of `view`, captures it while it is open (from another thread, as the
// menu's tracking loop holds this one), then closes it.
@MainActor func captureMenu(
  _ menu: NSMenu, at point: NSPoint, in view: NSView, window: NSWindow, name: String
) -> [Placed] {
  let level = window.level
  window.level = .floating
  window.orderFrontRegardless()
  let main = CGWindowID(window.windowNumber)
  nonisolated(unsafe) var placed: [Placed] = []
  nonisolated(unsafe) let open = menu
  DispatchQueue.global().asyncAfter(deadline: .now() + 0.9) {
    let menus = ownWindows().filter {
      $0.1 >= Int(CGWindowLevelForKey(.popUpMenuWindow)) && $0.2.width > 1
    }.map { $0.2 }
    placed = capture(main, menus: menus, name: name)
    RunLoop.main.perform(inModes: [.eventTracking, .default]) { open.cancelTracking() }
    CFRunLoopWakeUp(CFRunLoopGetMain())
  }
  menu.popUp(positioning: menu.items.first, at: point, in: view)
  window.level = level
  return placed
}

/*
 * Holds the mouse down at `point` (points from the panel's top-left), dragged to `dragTo` if
 * given, and captures it held, without moving the pointer: the events go to the panel alone. An
 * AppKit control tracks the mouse in a loop of its own until the mouse is up, so the capture and
 * the events after the press are sent from another thread.
 */
@MainActor func hold(_ window: NSWindow, at point: [Double], dragTo: [Double]?, name: String)
  async -> [Placed]
{
  let main = CGWindowID(window.windowNumber), number = window.windowNumber
  func event(_ type: NSEvent.EventType, _ at: [Double]) -> NSEvent {
    NSEvent.mouseEvent(
      with: type, location: NSPoint(x: at[0], y: height - at[1]), modifierFlags: [],
      timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: number, context: nil,
      eventNumber: 0, clickCount: 1, pressure: type == .leftMouseUp ? 0 : 1)!
  }
  let down = event(.leftMouseDown, point), up = event(.leftMouseUp, dragTo ?? point)
  var drags: [NSEvent] = []
  if let end = dragTo {
    for step in 1...8 {
      let t = Double(step) / 8
      let x: Double = point[0] + (end[0] - point[0]) * t
      let y: Double = point[1] + (end[1] - point[1]) * t
      drags.append(event(.leftMouseDragged, [x, y]))
    }
  }
  nonisolated(unsafe) var placed: [Placed] = []
  nonisolated(unsafe) var finished = false
  nonisolated(unsafe) let later = (drags, up)
  DispatchQueue.global().async {
    for drag in later.0 {
      Thread.sleep(forTimeInterval: 0.03)
      NSApp.postEvent(drag, atStart: false)
    }
    Thread.sleep(forTimeInterval: 0.6)
    placed = capture(main, name: name)
    NSApp.postEvent(later.1, atStart: false)
    DispatchQueue.main.async { finished = true }
  }
  window.sendEvent(down)
  while !finished { await settle(0.05) }
  await settle(0.6)
  return placed
}

func detached(_ work: @escaping @Sendable () -> [Placed]) async -> [Placed] {
  await Task.detached { work() }.value
}

@MainActor func run() async {
  var shots: [Shot] = []
  let accent = NSColor.controlAccentColor.usingColorSpace(.sRGB)!
  for scene in scenes {
    let id = scene["id"] as! String
    let titled = scene["window"] as? String == "titled"
    for theme in ["light", "dark"] {
      NSApp.appearance = NSAppearance(named: theme == "dark" ? .darkAqua : .aqua)
      for backdrop in backdrops {
        let image = backdropImage(backdrop)
        let panel = makePanel(titled: titled)
        let state = ChromeState()
        if titled {
          let host = NSHostingController(rootView: Chrome(backdrop: image, state: state))
          host.sceneBridgingOptions = [.toolbars, .title]
          panel.contentViewController = host
        } else {
          panel.contentView = NSHostingView(rootView: Scene(scene: scene, backdrop: image))
        }
        panel.setContentSize(NSSize(width: width, height: height))
        // Drawn first, then key only for as long as its captures take.
        panel.orderFrontRegardless()
        await settle(1.0)
        panel.makeKey()
        await settle(0.5)
        let base = "\(id)-\(theme)-\(backdrop)"
        func shot(_ state: String, _ placed: [Placed], frame: [Double]? = nil) {
          shots.append(
            Shot(
              file: placed[0].file, scene: id, theme: theme, backdrop: backdrop, state: state,
              windows: placed, frame: frame))
        }
        let main = CGWindowID(panel.windowNumber)
        shot("base", await detached { capture(main, name: base) })
        for spec in scene["states"] as? [[String: Any]] ?? [] {
          let extra = spec["state"] as! String
          if let press = spec["press"] as? [Double] {
            shot(
              extra,
              await hold(
                panel, at: press, dragTo: spec["drag"] as? [Double], name: "\(base)-\(extra)"))
            continue
          }
          switch extra {
          case "sheet", "alert":
            if extra == "sheet" { state.sheet = true } else { state.alert = true }
            await settle(1.4)
            // On macOS 27 the sheet is drawn into the panel's own image; its frame is its window's.
            let sheet = place(
              CGWindowID(panel.attachedSheet!.windowNumber), "", relativeTo: bounds(main))
            shot(
              extra, await detached { capture(main, name: "\(base)-\(extra)") },
              frame: [sheet.x, sheet.y, sheet.width, sheet.height])
            state.sheet = false
            state.alert = false
            await settle(1.0)
          case "menu":
            let menu = NSMenu()
            menu.autoenablesItems = false
            for title in ["New Message", "Reply", "Forward"] {
              menu.addItem(withTitle: title, action: nil, keyEquivalent: "")
            }
            menu.addItem(.separator())
            let flag = menu.addItem(withTitle: "Flag", action: nil, keyEquivalent: "l")
            flag.state = .on
            menu.addItem(withTitle: "Delete", action: nil, keyEquivalent: "")
            let view = panel.contentView!
            let placed = captureMenu(
              menu, at: NSPoint(x: 420, y: view.isFlipped ? 200 : height - 200), in: view,
              window: panel, name: "\(base)-menu")
            shot(
              extra, placed,
              frame: placed.count > 1
                ? [placed[1].x, placed[1].y, placed[1].width, placed[1].height] : nil)
          default:
            break
          }
        }
        panel.orderOut(nil)
        panel.close()
      }
    }
  }
  let manifest: [String: Any] = [
    "accent": [accent.redComponent, accent.greenComponent, accent.blueComponent].map {
      Int(($0 * 255).rounded())
    },
    "os": ProcessInfo.processInfo.operatingSystemVersionString,
    "platform": "macOS",
    "scale": NSScreen.main!.backingScaleFactor,
    "shots": try! JSONSerialization.jsonObject(with: JSONEncoder().encode(shots)),
  ]
  try! JSONSerialization.data(withJSONObject: manifest, options: [.prettyPrinted, .sortedKeys])
    .write(to: outDirectory.appendingPathComponent("manifest.json"))
}

let app = NSApplication.shared
app.setActivationPolicy(.accessory)
Task { @MainActor in
  await run()
  exit(0)
}
app.run()
