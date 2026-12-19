#!/usr/bin/env bash
# build-rows.sh <ref> <label>: the carousel rows lane's harness pages (its tools/harness) built
# from this folder's tree at <ref>, with tools/aliases.mts, into trees/dist-<label>. The tree
# is checked out at <ref> (git -C, its own root) and left back on `land`; the demo entry is
# put back from the ref. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head; H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rows-1140/tools/harness
REF="$1"; LABEL="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
grep -qx "demo/__anim" "$T/.git/info/exclude" || echo "demo/__anim" >> "$T/.git/info/exclude"
git -C "$T" checkout -q "$REF"
trap 'git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"; git -C "$T" checkout -q land' EXIT
mkdir -p "$T/demo/__anim"
cp -R "$H/." "$T/demo/__anim/"
cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
TS
cd "$T"
node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/vite.demo.land.config.mts" --logLevel warn
OUT="$L/trees/dist-$LABEL"
if [ -d "$OUT" ]; then rm -r "$OUT"; fi
mv "$T/dist-demo" "$OUT"
echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
