import SwiftUI

/*
 * iOS's own controls, laid out as native/ios/layout.json lays them, over the same backdrop PNG the
 * web page paints: the native half of the iOS A/B (scripts/native-ab/run.sh --platform ios). It
 * draws one scene in one state per launch, from its launch arguments:
 *
 *   -layout <layout.json> -backdrop <png> -scene <id> -state <base|sheet|alert|dialog|…>
 *
 * The UI test (NativeABUITests/Drive.swift) launches it once per capture, taps and holds what a
 * state needs, and has the host take the simulator's screen. Plain scenes lie over the whole
 * screen, the status bar over them; the chrome scene is a tab view whose first tab is a navigation
 * stack, the backdrop under both.
 */

let defaults = UserDefaults.standard
let layout =
  try! JSONSerialization.jsonObject(
    with: Data(contentsOf: URL(fileURLWithPath: defaults.string(forKey: "layout")!)))
  as! [String: Any]
let size = layout["size"] as! [String: Double]
let sceneSpec = (layout["scenes"] as! [[String: Any]]).first {
  $0["id"] as! String == defaults.string(forKey: "scene")!
}!
let launchState = defaults.string(forKey: "state")!
// Drawn pixel for pixel: the PNG was rendered at the screen's scale.
let backdrop = UIImage(
  cgImage: UIImage(contentsOfFile: defaults.string(forKey: "backdrop")!)!.cgImage!,
  scale: UIScreen.main.scale, orientation: .up)

@main struct NativeAB: App {
  var body: some SwiftUI.Scene {
    WindowGroup {
      if sceneSpec["window"] as! String == "chrome" {
        Chrome(state: launchState)
      } else {
        Plain(slots: sceneSpec["slots"] as! [[String: Any]])
      }
    }
  }
}

struct Backdrop: View {
  var body: some View {
    Image(uiImage: backdrop).interpolation(.none).ignoresSafeArea()
  }
}

struct Plain: View {
  let slots: [[String: Any]]
  var body: some View {
    ZStack(alignment: .topLeading) {
      Backdrop()
      ForEach(Array(slots.enumerated()), id: \.offset) { Slot(spec: $1) }
    }
    .frame(width: size["width"]!, height: size["height"]!, alignment: .topLeading)
    .ignoresSafeArea()
    .persistentSystemOverlays(.hidden)
  }
}

struct Slot: View {
  let spec: [String: Any]
  var body: some View {
    let native = spec["native"] as! [String: Any]
    Control(p: native)
      .disabled(native["disabled"] as? Bool ?? false)
      .frame(width: spec["w"] as! Double, height: spec["h"] as! Double)
      .offset(x: spec["x"] as! Double, y: spec["y"] as! Double)
  }
}

// MARK: Controls

func sizeNamed(_ name: String?) -> ControlSize {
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

// Each control holds its own value, so that a held or dragged one moves as it would in an app.
struct Control: View {
  let p: [String: Any]
  @State private var on = false
  @State private var number = 0
  @State private var value = 0.0
  @State private var text = ""
  @State private var loaded = false

  var body: some View {
    content.onAppear {
      on = p["on"] as? Bool ?? false
      number = p["value"] as? Int ?? p["selected"] as? Int ?? 0
      value = p["value"] as? Double ?? 0
      text = p["text"] as? String ?? ""
    }
  }

  @ViewBuilder var content: some View {
    let width = (p["width"] as? Double).map { CGFloat($0) }
    switch p["control"] as! String {
    case "button":
      button(p).controlSize(sizeNamed(p["size"] as? String)).fixedSize()
    case "toggle":
      Toggle("", isOn: $on).labelsHidden().fixedSize()
    case "stepper":
      Stepper("", value: $number).labelsHidden().fixedSize()
    case "slider":
      Slider(value: $value).frame(width: width)
    case "segmented":
      Picker("", selection: $number) {
        ForEach(Array((p["items"] as! [String]).enumerated()), id: \.offset) { Text($1).tag($0) }
      }.pickerStyle(.segmented).labelsHidden().fixedSize()
    case "popup":
      Picker("", selection: $number) {
        ForEach(Array((p["items"] as! [String]).enumerated()), id: \.offset) { Text($1).tag($0) }
      }.pickerStyle(.menu).labelsHidden().fixedSize()
    case "textfield":
      let field = TextField(p["placeholder"] as? String ?? "", text: $text).frame(width: width)
      if p["style"] as? String == "roundedBorder" {
        field.textFieldStyle(.roundedBorder)
      } else {
        field
      }
    case "text":
      Text(p["text"] as! String).fixedSize()
    case "glass":
      glassPanel(p)
    case "fusion":
      let side = p["size"] as! Double
      GlassEffectContainer(spacing: p["spacing"] as! Double) {
        HStack(spacing: p["gap"] as! Double) {
          Circle().fill(.clear).frame(width: side, height: side).glassEffect(.regular, in: .circle)
          Circle().fill(.clear).frame(width: side, height: side).glassEffect(.regular, in: .circle)
        }
      }
    case "form":
      List {
        Section("Section") {
          Toggle("Notifications", isOn: .constant(true))
          Picker("Sound", selection: .constant(0)) {
            Text("Glass").tag(0)
            Text("Ping").tag(1)
          }
          LabeledContent("Version", value: "1.0")
        }
      }
      .listStyle(.insetGrouped)
      .scrollContentBackground(.hidden)
      .scrollDisabled(true)
      .frame(width: width, height: (p["height"] as? Double).map { CGFloat($0) })
    default:
      EmptyView()
    }
  }
}

// MARK: The chrome: a tab bar, a navigation bar with its buttons and search, and what opens over it

struct Chrome: View {
  let state: String
  @State private var tab = 0
  @State private var search = ""
  @State private var sheet = false
  @State private var alert = false
  @State private var dialog = false

  var body: some View {
    TabView(selection: $tab) {
      Tab("Inbox", systemImage: "tray", value: 0) {
        NavigationStack {
          Color.clear
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(alignment: .topLeading) { Backdrop() }
            .navigationTitle("Mail")
            .toolbar {
              ToolbarItem(placement: .topBarLeading) {
                Button("Folders", systemImage: "sidebar.left") {}
              }
              ToolbarItemGroup(placement: .topBarTrailing) {
                Button("Compose", systemImage: "square.and.pencil") {}
                Menu("More", systemImage: "ellipsis") {
                  Button("New Message", systemImage: "square.and.pencil") {}
                  Button("Reply", systemImage: "arrowshape.turn.up.left") {}
                  Button("Forward", systemImage: "arrowshape.turn.up.right") {}
                  Divider()
                  Button("Flag", systemImage: "flag") {}
                  Button("Delete", systemImage: "trash", role: .destructive) {}
                }
              }
            }
            .searchable(text: $search, placement: .navigationBarDrawer(displayMode: .always))
        }
      }
      Tab("Drafts", systemImage: "doc", value: 1) { Backdrop() }
      Tab("Sent", systemImage: "paperplane", value: 2) { Backdrop() }
      Tab(value: 3, role: .search) { Backdrop() }
    }
    .sheet(isPresented: $sheet) {
      NavigationStack {
        Text("A sheet over the page, its buttons in its bar.")
          .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
          .padding(20)
          .navigationTitle("Sheet title")
          .navigationBarTitleDisplayMode(.inline)
          .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button(role: .cancel) {} }
            ToolbarItem(placement: .confirmationAction) { Button(role: .confirm) {} }
          }
      }
      .presentationDetents([.medium])
    }
    .alert("Alert title", isPresented: $alert) {
      Button("Cancel", role: .cancel) {}
      Button("OK") {}
    } message: {
      Text("An alert's message.")
    }
    .confirmationDialog("Dialog title", isPresented: $dialog, titleVisibility: .visible) {
      Button("Archive") {}
      Button("Delete", role: .destructive) {}
      Button("Cancel", role: .cancel) {}
    } message: {
      Text("A dialog's message.")
    }
    .task {
      try? await Task.sleep(for: .seconds(0.5))
      sheet = state == "sheet"
      alert = state == "alert"
      dialog = state == "dialog"
    }
  }
}
