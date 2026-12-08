#!/usr/bin/env bash
# build.sh <label>: builds tools/w (the witness page) from trees/r1's checked-out source into trees/r1/w-<label>,
# one guarded light run. Library source is never touched; the page is copied into trees/r1/w-src.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
L=${1:?label}
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
grep -qx "/w-\*" "$T/.git/info/exclude" || echo "/w-*" >> "$T/.git/info/exclude"
rm -rf "$T/w-src" "$T/w-dist" "$T/w-$L"
mkdir -p "$T/w-src" && cp -R "$D/tools/w/." "$T/w-src/"
echo "$(date +%T) build $L at $(git -C "$T" rev-parse --short HEAD)"
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
mv "$T/w-dist" "$T/w-$L"
echo "$(date +%T) built w-$L"
