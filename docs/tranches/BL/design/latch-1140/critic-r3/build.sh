#!/usr/bin/env bash
# build.sh <ref> <out-dir-name>: builds the critic's tree (trees/k, its own git root) at
# <ref> with the lane's harness page (tools/harness/pages/latch.vue, round 3's) and the
# critic's (critic-r3/harness/pages/attack3.vue), straight into trees/<out-dir-name> (vite
# empties and refills it). The harness stays in the tree's demo/__latch/ (excluded from
# git); the demo entry is put back from <ref> afterwards. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/k" && pwd)"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
REF="$1"; OUT="$HERE/../trees/$2"
[ -n "$2" ] || exit 2
git -C "$T" checkout -q "$REF"
mkdir -p "$T/demo/__latch/pages"
cp "$HERE/harness/entry.ts" "$T/demo/__latch/entry.ts"
cp "$HERE/../tools/harness/pages/latch.vue" "$HERE/harness/pages/attack3.vue" "$T/demo/__latch/pages/"
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__latch/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
( cd "$T" && node node_modules/vite/bin/vite.js build --config "$HERE/../critic-r1/vite.k.config.mts" --outDir "$OUT" --emptyOutDir --logLevel warn ) 2>&1 | grep -v -i 'warn\|^ *[0-9]* |\|^ *|' | tail -5
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
rm -f "$T/demo/main.demo.ts"
echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1)) $(date +%T)"
git -C "$T" status --short
