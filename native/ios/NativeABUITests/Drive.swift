import XCTest

/*
 * Drives the native half of the iOS A/B: launches NativeAB once per scene, backdrop and state of
 * native/ios/layout.json in the current appearance, taps or holds what the state needs, and asks
 * the host to take the screen (scripts/native-ab/run.sh watches <OUT>/requests: a request file is
 * named for how long to wait before taking it and the capture; the host writes <OUT>/<name>.png
 * and removes the request). A held control is held for longer than that wait, so the screen is
 * taken while the finger is down. Where a sheet, an alert, a dialog or a menu lies is read from the
 * accessibility tree, and everything is written to <OUT>/manifest-<theme>.json.
 *
 * Environment (TEST_RUNNER_ prefixed on xcodebuild's command line): LAYOUT, BACKDROPS, OUT, THEME.
 */
final class Drive: XCTestCase {
  struct Shot: Encodable {
    let file: String
    let scene: String
    let theme: String
    let backdrop: String
    let state: String
    let windows: [[String: Double]]
    let frame: [Double]?
  }

  let environment = ProcessInfo.processInfo.environment
  lazy var out = URL(fileURLWithPath: environment["OUT"]!)

  // An empty file, named "<delay> <name>": created in one step, so never read half written.
  func request(_ name: String, after delay: Double) {
    let requests = out.appendingPathComponent("requests")
    try! FileManager.default.createDirectory(at: requests, withIntermediateDirectories: true)
    precondition(
      FileManager.default.createFile(
        atPath: requests.appendingPathComponent("\(delay) \(name)").path, contents: nil))
  }

  func awaitCapture(_ name: String) {
    let file = out.appendingPathComponent("\(name).png").path
    let deadline = Date().addingTimeInterval(30)
    while !FileManager.default.fileExists(atPath: file) {
      precondition(Date() < deadline, "the host took no capture of \(name): is run.sh watching?")
      Thread.sleep(forTimeInterval: 0.1)
    }
  }

  // Where what the state opened lies, in points: an alert, a dialog (an action sheet), or the
  // smallest element that holds a sheet's bar or a menu's first item (a menu's collection view
  // reports its content's height, not the menu's).
  func frame(_ app: XCUIApplication, _ state: String) -> [Double]? {
    let element: XCUIElement
    switch state {
    case "alert": element = app.alerts.firstMatch
    case "dialog": element = app.sheets.firstMatch
    case "sheet", "menu":
      let holders = app.otherElements.containing(
        state == "sheet"
          ? NSPredicate(format: "elementType == %d AND identifier == 'Sheet title'",
            XCUIElement.ElementType.navigationBar.rawValue)
          : NSPredicate(format: "label == 'New Message'"))
      element = holders.allElementsBoundByIndex.min {
        $0.frame.width * $0.frame.height < $1.frame.width * $1.frame.height
      }!
    default: return nil
    }
    let f = element.frame
    return [f.minX, f.minY, f.width, f.height].map(Double.init)
  }

  func testCapture() throws {
    let theme = environment["THEME"]!
    let layoutPath = environment["LAYOUT"]!
    let layout =
      try JSONSerialization.jsonObject(with: Data(contentsOf: URL(fileURLWithPath: layoutPath)))
      as! [String: Any]
    let backdropDirectory = URL(fileURLWithPath: environment["BACKDROPS"]!)
    let backdrops = try FileManager.default.contentsOfDirectory(atPath: backdropDirectory.path)
      .filter { $0.hasSuffix(".png") }.sorted().map { String($0.dropLast(4)) }
    var shots: [Shot] = []
    let app = XCUIApplication()
    for scene in layout["scenes"] as! [[String: Any]] {
      let id = scene["id"] as! String
      for backdrop in backdrops {
        let states = [["state": "base"]] + (scene["states"] as? [[String: Any]] ?? [])
        for spec in states {
          let state = spec["state"] as! String
          let name = "\(id)-\(theme)-\(backdrop)\(state == "base" ? "" : "-\(state)")"
          app.launchArguments = [
            "-layout", layoutPath,
            "-backdrop", backdropDirectory.appendingPathComponent("\(backdrop).png").path,
            "-scene", id, "-state", spec["press"] == nil && spec["tap"] == nil ? state : "base",
          ]
          app.launch()
          Thread.sleep(forTimeInterval: 2.0)
          let origin = app.coordinate(withNormalizedOffset: .zero)
          func at(_ point: [Double]) -> XCUICoordinate {
            origin.withOffset(CGVector(dx: point[0], dy: point[1]))
          }
          if let point = spec["tap"] as? [Double] {
            at(point).tap()
            Thread.sleep(forTimeInterval: 1.5)
          }
          if let point = spec["press"] as? [Double] {
            // Held for longer than the host waits: the screen is taken with the finger down.
            request(name, after: 2.5)
            if let end = spec["drag"] as? [Double] {
              at(point).press(
                forDuration: 0.5, thenDragTo: at(end), withVelocity: 120, thenHoldForDuration: 4)
            } else {
              at(point).press(forDuration: 5)
            }
          } else {
            request(name, after: 0)
          }
          awaitCapture(name)
          shots.append(
            Shot(
              file: "\(name).png", scene: id, theme: theme, backdrop: backdrop, state: state,
              windows: [], frame: frame(app, state)))
        }
      }
    }
    app.terminate()
    let accent = UIColor.systemBlue.resolvedColor(
      with: UITraitCollection(userInterfaceStyle: theme == "dark" ? .dark : .light))
    var red: CGFloat = 0, green: CGFloat = 0, blue: CGFloat = 0, alpha: CGFloat = 0
    accent.getRed(&red, green: &green, blue: &blue, alpha: &alpha)
    let manifest: [String: Any] = [
      "platform": "iOS",
      "os": "iOS \(UIDevice.current.systemVersion), \(environment["SIMULATOR_DEVICE_NAME"]!)",
      "scale": UIScreen.main.scale,
      "accent": [red, green, blue].map { Int(($0 * 255).rounded()) },
      "shots": try JSONSerialization.jsonObject(with: JSONEncoder().encode(shots)),
    ]
    try JSONSerialization.data(withJSONObject: manifest, options: [.prettyPrinted, .sortedKeys])
      .write(to: out.appendingPathComponent("manifest-\(theme).json"))
  }
}
