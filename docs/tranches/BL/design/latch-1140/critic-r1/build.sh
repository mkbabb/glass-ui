#!/usr/bin/env bash
# build.sh <ref> <label>: builds the critic's tree (trees/k, its own git root) at <ref>
# with the lane's harness page (../tools/harness/pages/latch.vue) and the critic's
# (harness/pages/attack.vue), into trees/kdist-<label>. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/k" && pwd)"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
REF="$1"; LABEL="$2"
for x in demo/__latch demo/main.demo.ts dist-demo tests/composables/motion/latch-attack.test.ts; do grep -qx "$x" "$T/.git/info/exclude" || echo "$x" >> "$T/.git/info/exclude"; done
git -C "$T" checkout -q "$REF"
if [ -d "$T/demo/__latch" ]; then rm -r "$T/demo/__latch"; fi
mkdir -p "$T/demo/__latch/pages"
cp "$HERE/harness/entry.ts" "$T/demo/__latch/entry.ts"
cp "$HERE/../tools/harness/pages/latch.vue" "$HERE/harness/pages/attack.vue" "$T/demo/__latch/pages/"
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__latch/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
( cd "$T" && node node_modules/vite/bin/vite.js build --config "$HERE/vite.k.config.mts" --logLevel warn )
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
rm -f "$T/demo/main.demo.ts"
rm -r "$T/demo/__latch"
OUT="$HERE/../trees/kdist-$LABEL"
if [ -d "$OUT" ]; then rm -r "$OUT"; fi
mv "$T/dist-demo" "$OUT"
echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
git -C "$T" status --short
