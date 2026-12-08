#!/bin/sh
# The macOS native A/B in one command: builds the native app (native/macos), serves the demo,
# exports the backdrops and captures the web page (capture-web.ts), captures the Mac's own
# controls over the same backdrops, and measures both (measure.py).
#
#   scripts/native-ab/run.sh [out dir]
#
# Writes captures to <out>/run, left/right crops (left native, right web) to <out>/macos, and the
# numbers to docs/native-ab/macos.{json,md}. Apple's pixels stay in <out>: never commit them.
# Needs the Command Line Tools (swiftc), uv, and Screen Recording for the terminal. While the
# native app runs, its window lies behind every other window and holds the keyboard focus for a
# moment per capture; an open menu shows above the others for about a second.
set -eu
root=$(cd "$(dirname "$0")/../.." && pwd)
out=${1:-${TMPDIR:-/tmp}/meniscus-native-ab}
port=${PORT:-4307}
mkdir -p "$out/build"
rm -rf "$out/run" "$out/macos"
mkdir -p "$out/run/native"

swiftc -O -swift-version 5 -o "$out/build/native-ab" "$root/native/macos/NativeAB.swift"
scale=$(osascript -l JavaScript -e 'ObjC.import("AppKit"); $.NSScreen.mainScreen.backingScaleFactor')

cd "$root"
node node_modules/vite/bin/vite.js --port "$port" --strictPort >"$out/run/vite.log" 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT INT TERM
until curl -sf "http://127.0.0.1:$port/native-ab.html" >/dev/null; do sleep 0.2; done

node scripts/native-ab/capture-web.ts "$out/run" "http://127.0.0.1:$port" "$scale"
"$out/build/native-ab" native/layout.json "$out/run/backdrops" "$out/run/native"
mkdir -p docs/native-ab
uv run -q scripts/native-ab/measure.py "$out/run" native/layout.json "$out/macos" docs/native-ab/macos
