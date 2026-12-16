#!/usr/bin/env bash
# build.sh <ref> <label>: the lane's tools/build.sh, pointed at the round 3 critic's tree
# (trees/c3, its own git root) and its builds (trees/c3-<label>). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../../trees/c3" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
grep -qx "demo/__anim" "$T/.git/info/exclude" || echo "demo/__anim" >> "$T/.git/info/exclude"
git -C "$T" checkout -q "$REF"
mkdir -p "$T/demo/__anim"
cp -R "$HERE/harness/." "$T/demo/__anim/"
cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
TS
cd "$T"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
OUT="$HERE/../../trees/c3-$LABEL"
if [ -d "$OUT" ]; then rm -r "$OUT"; fi
mv "$T/dist-demo" "$OUT"
git -C "$T" status --short
echo "built $REF -> $OUT"
