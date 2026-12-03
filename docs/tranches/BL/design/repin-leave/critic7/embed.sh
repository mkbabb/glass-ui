#!/usr/bin/env bash
# embed.sh (the round-7 critic) <glass-tree>...: keyframes' embed (trees/c7-kf, kf62g 4519dce8
# without docs/) built on each glass tree's library build (dist/, from bytes.sh; seated as a
# copy, package.json and dist) and read by harness/r7/probe-embed.mjs as keyframes'
# embed-weight spec reads it. Logs in critic7/logs/budget. Takes this seat's lock. Run under
# the guard.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
L="$(pwd)/.seat"
while ! mkdir "$L" 2>/dev/null; do
  owner=$(cat "$L/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$L"; continue; fi
  sleep 5
done
echo $$ > "$L/pid"
trap 'rm -rf "$L"' EXIT
REC="$(pwd)/logs/budget"; KF="$(cd ../trees/c7-kf && pwd)" || exit 2; PE="$(cd ../harness/r7 && pwd)/probe-embed.mjs"
mkdir -p "$REC"
for tree in "$@"; do
  T="$(cd "$tree" && pwd)" || exit 2; name=$(basename "$T")
  [ -f "$T/dist/index.js" ] || [ -d "$T/dist" ] || { echo "$name: no dist"; continue; }
  G="$KF/node_modules/@mkbabb/glass-ui"
  rm -rf "$G"; mkdir -p "$G"; cp "$T/package.json" "$G/"; cp -R "$T/dist" "$G/dist"
  (cd "$KF" && rm -rf dist/gh-pages/embed && node node_modules/vite/bin/vite.js build --mode gh-pages-embed --logLevel warn) > "$REC/kf-embed-$name.log" 2>&1 || { echo "$name embed build failed"; continue; }
  node "$PE" "$KF/dist/gh-pages" "$name" "$REC/embed.jsonl" >> "$REC/kf-embed-$name.log" 2>&1 || echo "$name embed read failed"
done
cut -c1-200 "$REC/embed.jsonl"
