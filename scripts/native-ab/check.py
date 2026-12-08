# /// script
# requires-python = ">=3.11"
# ///
"""
What the components must match of the platform's own controls: assertions on the native A/B's
measurements (measure.py), each a bound on native − web for the slots it names, in both themes
over the flat backdrop unless it says otherwise. Fails (exit 1) on any assertion not met.

    uv run scripts/native-ab/check.py <macos|ios> <results.json>

Lengths are in points (1 px on the Mac's capture, 3 on iOS's), colours ΔE2000, edges and shadows
in levels of luminance, scrims in levels of the page's mean change. The bounds sit above the
captures' noise floor (2 levels at most on the Mac, none on iOS): ΔE 3 is the least two captures of
one flat colour differ by after the Mac's colour conversion, so a body of glass, which also carries
its bend and the antialiased label's fringe, is held to 4 and an opaque one to 3.
"""

import json
import re
import sys
from pathlib import Path

platform, results = sys.argv[1], json.loads(open(sys.argv[2]).read())
layout = json.loads((Path(__file__).parents[2] / "native" / platform / "layout.json").read_text())
# Slots the web side draws nothing for (the Mac's mini and small buttons).
WEBLESS = {s["id"] for scene in layout["scenes"] for s in scene["slots"] if s["web"] is None}
SCALE = 3 if platform == "ios" else 1
LENGTHS = {"width", "height", "radius", "ink.height", "ink.width", "ink.left", "ink.baseline",
           "ink.stroke", "shadow.reach", "thumb.width", "thumb.height", "track.height"}

# (platforms, slot pattern, state (a pattern), metrics, bound, themes, backdrops, what it holds)
BOTH, LIGHT, DARK, FLAT, ALL = ("light", "dark"), ("light",), ("dark",), ("flat",), ("flat", "picture")
GLASS = r"button\.glass\.(regular|large|extraLarge|cjk|disabled\.\w+)|glass\.regular\.capsule"
GLASS_DARK = (r"button\.glass\.(large|extraLarge|cjk|disabled\.(large|extraLarge))"
              r"|glass\.regular\.capsule")
ASSERTIONS = [
    # A control's glass (a button's, a capsule's): as bright as the platform's, and edged as it is:
    # light, a dark line about 0.7pt wide with a bright one inside it; dark, a bright rim alone.
    ("macos ios", GLASS, "base", ["body.deltaE"], 4, BOTH, FLAT, "control glass: body"),
    ("macos ios", GLASS, "base", ["edge.top.outline", "edge.bottom.outline"], 20, LIGHT, FLAT,
     "control glass: the outermost row (the dark line)"),
    ("macos ios", GLASS, "base", ["edge.top.rim", "edge.bottom.rim"], 12, LIGHT, FLAT,
     "control glass: the rim inside it"),
    # Dark, the Mac's rounded rectangle (its regular size) has a dark pixel outside its sides that
    # reaches a row past its top and bottom, which shifts the rows read: its capsules alone.
    ("macos ios", GLASS_DARK, "base", ["edge.top.outline", "edge.bottom.outline", "edge.top.rim",
                                       "edge.bottom.rim"], 12, DARK, FLAT,
     "control glass, dark: the rim"),
    # Prominent: the accent, its label white; disabled, the plain glass's grey. One accent serves
    # both prominent styles, which the Mac draws ΔE 7 apart in the dark (its glass lifts the
    # accent): held to 6. The Mac's glass draws the label vibrant, (229, 255, 255) over its
    # accent: white is held only where the platform draws it white.
    ("macos ios", r"button\.(glass|bordered)Prominent\.(regular|large|extraLarge)", "base",
     ["body.deltaE"], 6, BOTH, FLAT, "prominent: accent body"),
    ("macos ios", r"button\.borderedProminent\.(regular|large|extraLarge)", "base",
     ["ink.colour"], 5, BOTH, FLAT, "prominent: white label"),
    ("ios", r"button\.glassProminent\.(regular|large)", "base", ["ink.colour"], 5, BOTH, FLAT,
     "prominent glass: white label"),
    ("macos ios", r"button\.glassProminent\.disabled\.\w+", "base", ["body.deltaE"], 4, BOTH,
     FLAT, "prominent, disabled: grey glass"),
    # Destructive: the plain glass, its label red (the label's colour is the one deviation: see
    # docs/controls.md).
    ("macos ios", r"button\.glass\.destructive\.\w+", "base", ["body.deltaE"], 4, BOTH, FLAT,
     "destructive: neutral glass"),
    # Plain: the label alone; bordered: a faint fill (the Mac's), or none that shows (iOS's); a
    # pop-up button: its label and chevrons, on the Mac on the bordered fill.
    ("macos ios", r"button\.plain\.\w+", "base", ["width", "height"], 1, BOTH, FLAT,
     "plain: label only"),
    ("macos ios", r"button\.bordered\.\w+", "base", ["width", "height"], 1, BOTH, FLAT,
     "bordered: size"),
    ("macos", r"button\.bordered\.\w+", "base", ["body.deltaE"], 3, BOTH, FLAT,
     "bordered: faint fill"),
    ("macos ios", r"picker\.menu", "base", ["width", "height"], 1, BOTH, FLAT, "menu picker: size"),
    ("macos", r"picker\.menu", "base", ["body.deltaE"], 3, BOTH, FLAT, "menu picker: fill"),
    # The Mac's buttons: a rounded rectangle at regular size (a 5.4 corner), a capsule from large
    # up; and the sizes. Dark, the regular one's box takes in the dark pixels just outside its
    # corners, a row past its top and bottom (a 26 by 8 box for a 24 by 5 shape): its width alone.
    ("macos", r"button\.(glass|glassProminent)\.(regular|large|extraLarge)", "base",
     ["width", "height", "radius"], 1, LIGHT, FLAT, "Mac button: size and corner"),
    ("macos", r"button\.(glass|glassProminent)\.(large|extraLarge)", "base",
     ["width", "height", "radius"], 1, DARK, FLAT, "Mac button, dark: size and corner"),
    ("macos", r"button\.(glass|glassProminent)\.regular", "base", ["width"], 1, DARK, FLAT,
     "Mac button, dark: width"),
    ("ios", r"button\.(glass|glassProminent)\.(regular|large)", "base", ["width", "height"], 1,
     BOTH, FLAT, "iOS button: size"),
    # Held on iOS: a button grows and brightens; a switch's thumb turns into a 59 by 39 lens (73
    # by 48 with the track and its shadow); a segmented control's into a 75 by 44.5 one (52 tall
    # with its shadow).
    ("ios", r"press\.button\.glass", "press.button.glass", ["width", "height"], 1, BOTH, FLAT,
     "iOS held button: grows"),
    ("ios", r"press\.button\.glass", "press.button.glass", ["body.deltaE"], 5, BOTH, FLAT,
     "iOS held button: brightens"),
    ("ios", r"press\.toggle\.switch", "press.toggle.switch", ["width", "height"], 1, BOTH, FLAT,
     "iOS held switch: lens"),
    ("ios", r"press\.segmented", "press.segmented", ["height"], 1, BOTH, FLAT,
     "iOS held segmented control: lens"),
    ("ios", r"toggle\.switch\.on", "base", ["ink.colour"], 5, BOTH, FLAT, "iOS switch: green"),
    # Held on the Mac nothing swells (AppKit's buttons, switch and segmented control keep their
    # size); a button darkens in the light and lightens in the dark, its label as it was. A
    # prominent one is held to 6, as at rest.
    ("macos", r"press\.button\.glass", "press.button.glass", ["width", "height"], 1, BOTH, FLAT,
     "Mac held button: keeps its size"),
    ("macos", r"press\.button\.glass", "press.button.glass", ["body.deltaE"], 4, BOTH, FLAT,
     "Mac held button: darker (light), lighter (dark)"),
    ("macos", r"press\.button\.glassProminent", "press.button.glassProminent", ["body.deltaE"], 6,
     BOTH, FLAT, "Mac held prominent button: darker (light), lighter (dark)"),
    ("macos", r"press\.toggle\.switch", "press.toggle.switch", ["width", "height"], 1, BOTH, FLAT,
     "Mac held switch: keeps its size"),
    ("macos", r"press\.segmented", "press.segmented", ["width", "height"], 1, BOTH, FLAT,
     "Mac held segmented control: keeps its size"),
    # A switch: the Mac's 54 by 24 (the box a row taller, its thumb's shadow), iOS's 63 by 28; on,
    # the Mac's the accent (its dark blue, [18, 124, 250], ΔE 4.4 from the dark accent).
    ("macos ios", r"toggle\.switch\.(on|off|disabled)|press\.toggle\.switch", "base",
     ["width", "height"], 1, BOTH, FLAT, "switch: size"),
    ("macos", r"toggle\.switch\.on", "base", ["ink.colour"], 5, BOTH, FLAT, "Mac switch: accent"),
    # A segmented control at rest: the Mac's 180 by 24, three 60pt segments; iOS's track too faint
    # to read (2 or 3 levels off the grey), so its box is its labels' span (416 at 3x, three 55pt
    # segments) by its chip's 28.
    ("macos ios", r"picker\.segmented(\.disabled)?|press\.segmented", "base", ["width", "height"], 1,
     BOTH, FLAT, "segmented control: size"),
    # A sheet and an alert. The Mac's: opaque, the window behind lightened (light) or darkened
    # (dark); laid out as the Mac's are, which their size holds (a sheet's height, an alert's
    # 260 by 122). iOS's: 386 wide with a 43 corner, the page dimmed, a shadow; its confirmation
    # dialog (a popover in the middle) is the same glass with the same shadow over the page left
    # as it is.
    ("macos", r"sheet|alert", None, ["body.deltaE"], 3, BOTH, FLAT, "Mac sheet: opaque"),
    ("macos", r"sheet|alert", None, ["width", "height"], 1, BOTH, FLAT, "Mac sheet: size"),
    ("macos ios", r"sheet|alert|dialog", None, ["scrim"], 10, BOTH, ALL,
     "sheet: what lies behind"),
    ("ios", r"sheet|alert|dialog", None, ["width", "height"], 1, BOTH, FLAT, "iOS sheet: size"),
    ("ios", r"sheet|alert|dialog", None, ["body.deltaE"], 5, BOTH, FLAT, "iOS sheet: body"),
    ("ios", r"sheet|alert|dialog", None, ["shadow.depth"], 8, BOTH, FLAT, "iOS sheet: shadow"),
    # Menus: the Mac's 173 wide (NSMenu's columns: the text and the shortcut each as wide as its
    # widest), no dark hairline; iOS's 250 wide; each its glass's body. Dark over the flat grey
    # the Mac's menu lies within a few levels of it (123 over 128): its shape is not read there
    # (no radius; the body taken from its label). Its dark corner is not held (over the picture the
    # native corner reads 12 to 16 as what lies behind it changes); its dark body is held over the
    # picture, where it is read.
    ("macos ios", r"menu", "menu", ["width"], 1, BOTH, FLAT, "menu: width"),
    ("macos", r"menu", "menu", ["radius"], 1, LIGHT, FLAT, "Mac menu: corner"),
    ("macos", r"menu", "menu", ["body.deltaE"], 4, LIGHT, FLAT, "Mac menu: body"),
    ("macos", r"menu", "menu", ["body.deltaE"], 4, DARK, ("picture",), "Mac menu, dark: body"),
    ("ios", r"menu", "menu", ["body.deltaE"], 4, BOTH, FLAT, "iOS menu: body"),
    # A slider's track is seen end to end.
    ("macos ios", r"slider(\.disabled)?|press\.slider", "base", ["width"], 1, BOTH, FLAT,
     "slider: whole track"),
    # The Mac's stepper: its two arrows, up over down.
    ("macos", r"stepper", "base", ["width", "height"], 1, BOTH, FLAT, "Mac stepper: arrows"),
    # Text fields: the Mac's a 6pt corner on a light grey, 202 by 26 with the hairline outside it
    # for a field 200 wide, its search field a capsule of the same fill; iOS's 34 tall with a 4.4
    # corner, as wide as it is given. iOS's search field in a navigation bar: not glass, a capsule
    # of a fill seen only over the picture (over the grey only its magnifier and text are).
    ("macos", r"textfield\.(roundedBorder|automatic|cjk)|searchfield", "base", ["width", "height"],
     1, BOTH, FLAT, "Mac text field: size"),
    ("macos", r"textfield\.(roundedBorder|automatic)|searchfield", "base", ["radius"], 1, BOTH,
     FLAT, "Mac text field: corner"),
    ("macos", r"textfield\.(roundedBorder|automatic)|searchfield", "base", ["body.deltaE"], 3,
     BOTH, FLAT, "Mac text field: fill"),
    ("ios", r"textfield\.(roundedBorder|cjk)", "base", ["width", "height", "radius"], 1, BOTH,
     FLAT, "iOS text field: size"),
    ("ios", r"searchbar", "base", ["width", "height"], 1, BOTH, ALL, "iOS search bar: size"),
    ("ios", r"searchbar", "base", ["body.deltaE"], 3, BOTH, ALL, "iOS search bar: fill"),
    # The Mac's disclosure: a small chevron, what it holds indented under its label (33 in), its
    # line 20 below. Over the flat grey alone: white text over the picture's light parts is all
    # but unseen on both sides, and what is read of it there is fragments.
    ("macos", r"disclosure\.(open|closed)", "base", ["width", "height"], 1, BOTH, FLAT,
     "Mac disclosure: chevron and indent"),
    # A label starts where the platform's does (a text field beside it does not reach into it).
    ("macos ios", r"label\.cjk", "base", ["ink.left"], 1, BOTH, ALL, "label: where it starts"),
    # A group of settings: the Mac's a faint wash with no edge, its rows read where its header and
    # its labels lie (the wash is 4 levels off the grey, under the box's 5); iOS's inset grouped.
    # The Mac's box also holds the switch in it, the only measure of it there is (none is taken of
    # a control within a slot): its height the small switch's row (36; a regular switch makes it
    # 38), its width in the light how far the small thumb's shadow reaches past the track (3,
    # where it is still 2 levels under the wash; the dark wash, 4 over the grey, hides it).
    ("macos ios", r"form\.grouped", "base", ["width", "height"], 1, BOTH, FLAT, "form: size"),
    ("macos ios", r"form\.grouped", "base", ["body.deltaE"], 4, BOTH, FLAT, "form: fill"),
    # The Mac's sidebar: all but opaque in the light.
    ("macos", r"sidebar", "base", ["body.deltaE"], 4, BOTH, FLAT, "Mac sidebar: fill"),
    # Its selected row: the accent, its label and icon white, the other rows' icons in the accent.
    # What the measure reads as a sidebar's ink (over 40 levels off its fill, away from its edges)
    # is mostly that row's fill: a faint fill reads as the labels' black or white instead (ΔE 40
    # and more). One accent serves every control, and the Mac's sidebar draws its own up to ΔE 5
    # from it ((0, 113, 245) against #007aff light, (0, 122, 255) against #0088ff dark): held to 6.
    ("macos", r"sidebar", "base", ["ink.colour"], 6, BOTH, FLAT, "Mac sidebar: selected row"),
    # The Mac's toolbar: 52 tall over a band of its own (235 light, 58 dark over grey 128), its
    # items merged into one capsule of glass on it beside the search field's (242 and 91 there).
    ("macos", r"toolbar\.group", "base", ["width", "height"], 1, BOTH, FLAT, "Mac toolbar: band"),
    ("macos", r"toolbar\.group", "base", ["body.deltaE"], 4, BOTH, FLAT,
     "Mac toolbar: band and glass"),
    # Text as thin as the platform's.
    ("macos ios", r"button\.glass\.(regular|large|cjk)|textfield\.roundedBorder|label\.cjk",
     "base", ["ink.stroke"], 0.15, BOTH, FLAT, "text: stroke"),
    # The details seen magnified (measure.py `sides`): along each side's normal, per channel, the
    # highlight just inside the edge (`hi`), the dark line at it (`line`), the colours parting
    # (`chroma`, `tint`: blue less red, less the face's) and the shadow outside it.
    #
    # Prominent glass: the accent lit along its edge, a few pixels a highlight (the Mac's top and
    # bottom: +24 light, +23 dark; iOS's +30 to +40), not a flat fill; and its dark line outside.
    ("macos ios", r"button\.glassProminent\.(regular|large|extraLarge)|press\.button\.glassProminent",
     "base", ["top.hi", "bottom.hi"], 6, BOTH, FLAT, "prominent glass: the highlight at its edge"),
    ("macos ios", r"button\.glassProminent\.(regular|large|extraLarge)|press\.button\.glassProminent",
     "base", ["top.line", "bottom.line"], 12, BOTH, FLAT, "prominent glass: the line at its edge"),
    # A held control's lens on iOS (a switch's, a segmented control's, a slider's thumb): a dark
    # line at its edge (−30 to −42 over grey 128) and no white highlight inside it (+17 to +28 where
    # the colours part); its colours part there (blue less red +6 to +12 on top and bottom, up to
    # 36 apart); a shadow below.
    ("ios", r"press\.(toggle\.switch|segmented|slider)", r"press\.toggle\.switch|press\.segmented|drag\.slider",
     ["top.hi", "bottom.hi"], 8, BOTH, FLAT, "iOS lens: no white rim"),
    ("ios", r"press\.(toggle\.switch|segmented|slider)", r"press\.toggle\.switch|press\.segmented|drag\.slider",
     ["top.line", "bottom.line"], 12, BOTH, FLAT, "iOS lens: the dark line at its edge"),
    ("ios", r"press\.(toggle\.switch|segmented)", r"press\.toggle\.switch|press\.segmented",
     ["top.chroma", "bottom.chroma"], 10, BOTH, FLAT, "iOS lens: its colours part at the edge"),
    ("ios", r"press\.(toggle\.switch|segmented)", r"press\.toggle\.switch|press\.segmented",
     ["top.tint", "bottom.tint"], 6, BOTH, FLAT, "iOS lens: which way they part"),
    ("ios", r"press\.(toggle\.switch|segmented|slider)", r"press\.toggle\.switch|press\.segmented|drag\.slider",
     ["bottom.shadow.depth"], 4, BOTH, FLAT, "iOS lens: the shadow below"),
    ("ios", r"press\.(toggle\.switch|segmented|slider)", r"press\.toggle\.switch|press\.segmented|drag\.slider",
     ["bottom.shadow.at"], 1.5, BOTH, FLAT, "iOS lens: where the shadow is deepest"),
    # The Mac's held slider thumb: a lens with a dark line (−30 to −39) and no highlight.
    ("macos", r"press\.slider", r"drag\.slider", ["top.hi", "bottom.hi"], 8, BOTH, FLAT,
     "Mac held thumb: no white rim"),
    ("macos", r"press\.slider", r"drag\.slider", ["top.line", "bottom.line"], 12, BOTH, FLAT,
     "Mac held thumb: the dark line at its edge"),
    # A slider as the platform draws it: its thumb's size at rest (the Mac's 20 by 16, iOS's 37 by
    # 24; read 0.78 of the way down, clear of the track) and held (the Mac's 28 by 24, iOS's 58 by
    # 38), and its track left as it is while the thumb is held (no bulge, no glass along it).
    ("macos ios", r"slider(\.disabled)?|press\.slider", "base", ["thumb.width", "thumb.height"], 1,
     BOTH, FLAT, "slider: thumb at rest"),
    ("macos ios", r"press\.slider", r"drag\.slider", ["thumb.width", "thumb.height"], 1, BOTH, FLAT,
     "slider: thumb held"),
    ("macos ios", r"press\.slider", r"drag\.slider", ["track.height"], 1, BOTH, FLAT,
     "slider held: the track as it was"),
    ("macos ios", r"press\.slider", r"drag\.slider", ["track.deltaE"], 3, BOTH, FLAT,
     "slider held: the track's colour as it was"),
]

failed = 0
for platforms, pattern, state, metrics, bound, themes, backdrops, what in ASSERTIONS:
    if platform not in platforms.split():
        continue
    slot = re.compile(f"^({pattern})$")
    for metric in metrics:
        limit = bound * SCALE if metric in LENGTHS else bound
        rows = [
            r for r in results["slots"]
            if slot.match(r["slot"]) and r["slot"] not in WEBLESS
            and (state is None or re.fullmatch(state, r["state"]))
            and r["theme"] in themes and r["backdrop"] in backdrops
        ]
        measured = [(r, r.get("delta", {}).get(metric)) for r in rows]
        missing = [r for r, value in measured if value is None]
        worst = max(((r, v) for r, v in measured if v is not None), key=lambda m: abs(m[1]),
                    default=None)
        ok = bool(rows) and not missing and worst is not None and abs(worst[1]) <= limit
        failed += not ok
        where = (f"{worst[0]['slot']} {worst[0]['theme']}/{worst[0]['backdrop']}: {worst[1]:g}"
                 if worst else "no measurement")
        if missing:
            where += f"; unmeasured {len(missing)} ({missing[0]['slot']} {missing[0]['theme']})"
        print(f"{'PASS' if ok else 'FAIL'}  {what} · {metric} |native − web| ≤ {limit:g}"
              f"  worst {where}")
print(f"{failed} failed")
sys.exit(1 if failed else 0)
