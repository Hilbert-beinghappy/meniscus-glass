#!/bin/sh
# The native A/B in one command: serves the demo, exports the backdrops and captures the web page
# (capture-web.ts), captures the platform's own controls over the same backdrops, and measures both
# (measure.py).
#
#   scripts/native-ab/run.sh [--platform macos|ios] [out dir]
#
# Writes captures to <out>/run, left/right crops (left native, right web) to <out>/<platform>, and
# the numbers to docs/native-ab/<platform>.{json,md}, then checks them (check.py) and fails on any
# assertion not met. Apple's pixels stay in <out>: never commit them.
#
# NATIVE=<dir> takes the native captures from <dir> (an earlier run's <out>/run/native, another <out>) instead
# of capturing them again: after a change to the web side alone, a run then takes as long as the
# web's captures.
#
# macos: needs the Command Line Tools (swiftc), uv, and Screen Recording for the terminal. While
# the native app (native/macos) runs, its window lies behind every other window and holds the
# keyboard focus for a moment per capture; an open menu shows above the others for about a second.
#
# ios: needs Xcode and the iOS 27.2 simulator runtime. Creates (once) and boots a simulator named
# meniscus-native-ab, an iPhone 17 Pro (402 × 874 pt at 3x), fixes its status bar at 9:41, builds
# native/ios (DerivedData in <out>/DerivedData) and runs its UI test once per appearance: the test
# launches the app per scene, backdrop and state, taps or holds it, and asks for each capture by a
# file in <out>/run/native/requests, which this script answers with the simulator's screen.
set -eu
platform=macos
if [ "${1:-}" = --platform ]; then
  platform=$2
  shift 2
fi
root=$(cd "$(dirname "$0")/../.." && pwd)
out=${1:-${TMPDIR:-/tmp}/meniscus-native-ab}
port=${PORT:-4307}
rm -rf "$out/run" "$out/$platform"
mkdir -p "$out/run/native"

cd "$root"
node node_modules/vite/bin/vite.js --port "$port" --strictPort >"$out/run/vite.log" 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT INT TERM
until curl -sf "http://127.0.0.1:$port/native-ab.html" >/dev/null; do sleep 0.2; done

if [ -n "${NATIVE:-}" ]; then
  node scripts/native-ab/capture-web.ts "$out/run" "http://127.0.0.1:$port" \
    "$(jq .scale "$NATIVE"/manifest*.json | head -1)" "$platform"
  cp -R "$NATIVE"/. "$out/run/native"
elif [ "$platform" = macos ]; then
  mkdir -p "$out/build"
  swiftc -O -swift-version 5 -o "$out/build/native-ab" "$root/native/macos/NativeAB.swift"
  scale=$(osascript -l JavaScript -e 'ObjC.import("AppKit"); $.NSScreen.mainScreen.backingScaleFactor')
  node scripts/native-ab/capture-web.ts "$out/run" "http://127.0.0.1:$port" "$scale" macos
  "$out/build/native-ab" native/macos/layout.json "$out/run/backdrops" "$out/run/native"
else
  device=$(xcrun simctl list devices | sed -n 's/^ *meniscus-native-ab (\([0-9A-F-]*\)).*/\1/p')
  if [ -z "$device" ]; then
    device=$(xcrun simctl create meniscus-native-ab \
      com.apple.CoreSimulator.SimDeviceType.iPhone-17-Pro \
      com.apple.CoreSimulator.SimRuntime.iOS-27-2)
  fi
  xcrun simctl bootstatus "$device" -b >/dev/null
  xcrun simctl status_bar "$device" override --time 9:41 --dataNetwork wifi --wifiMode active \
    --wifiBars 3 --cellularMode active --cellularBars 4 --batteryState charged --batteryLevel 100
  xcodebuild build-for-testing -quiet -project native/ios/NativeAB.xcodeproj -scheme NativeAB \
    -destination "id=$device" -derivedDataPath "$out/DerivedData"
  node scripts/native-ab/capture-web.ts "$out/run" "http://127.0.0.1:$port" 3 ios
  native="$out/run/native"
  mkdir -p "$native/requests"
  # Answers the UI test's requests: waits as long as the request says, then takes the screen.
  (
    while :; do
      for request in "$native"/requests/*; do
        [ -e "$request" ] || continue
        # A request being written (Foundation's atomic write: <name>.sb-<random>) is not one yet.
        case $request in *.sb-*) continue ;; esac
        request=$(basename "$request")
        name=${request#* }
        sleep "${request%% *}"
        xcrun simctl io "$device" screenshot --mask=ignored "$native/.$name.png" >/dev/null 2>&1
        mv "$native/.$name.png" "$native/$name.png"
        rm "$native/requests/$request"
      done
      sleep 0.05
    done
  ) &
  watcher=$!
  trap 'kill $server $watcher 2>/dev/null' EXIT INT TERM
  for theme in light dark; do
    xcrun simctl ui "$device" appearance "$theme"
    TEST_RUNNER_LAYOUT="$root/native/ios/layout.json" TEST_RUNNER_BACKDROPS="$out/run/backdrops" \
      TEST_RUNNER_OUT="$native" TEST_RUNNER_THEME="$theme" \
      xcodebuild test-without-building -quiet -project native/ios/NativeAB.xcodeproj \
      -scheme NativeAB -destination "id=$device" -derivedDataPath "$out/DerivedData" \
      -resultBundlePath "$out/run/$theme.xcresult"
  done
fi
mkdir -p docs/native-ab
uv run -q scripts/native-ab/measure.py "$out/run" "native/$platform/layout.json" "$out/$platform" \
  "docs/native-ab/$platform"
uv run -q scripts/native-ab/check.py "$platform" "docs/native-ab/$platform.json"
