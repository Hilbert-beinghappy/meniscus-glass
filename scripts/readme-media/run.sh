#!/bin/sh
# The README's media in one command: serves the demo, captures every picture and clip
# (capture.ts) and encodes them into docs/media (encode.py).
#
#   scripts/readme-media/run.sh [native A/B out dir…]
#
# Needs uv. Given the out dirs of native A/B runs (scripts/native-ab/run.sh --platform macos <dir>,
# and --platform ios <another dir>), it also sets the platform's own controls beside ours
# (native-macos.webp, native-ios.webp, native-ios-held.webp); without them, those files are left
# as they are. Apple's pixels enter docs/media only cropped and composed that way.
# ONLY=<name>,<name> remakes just those (capture.ts). Captures go to $OUT (default
# ${TMPDIR:-/tmp}/meniscus-readme-media).
set -eu
root=$(cd "$(dirname "$0")/../.." && pwd)
out=${OUT:-${TMPDIR:-/tmp}/meniscus-readme-media}
port=${PORT:-4318}
rm -rf "$out"
mkdir -p "$out"

cd "$root"
node node_modules/vite/bin/vite.js --port "$port" --strictPort >"$out/vite.log" 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT INT TERM
until curl -sf "http://127.0.0.1:$port/" >/dev/null; do sleep 0.2; done

node scripts/readme-media/capture.ts "$out/captures" "http://127.0.0.1:$port" "$@"
uv run -q scripts/readme-media/encode.py "$out/captures" docs/media
