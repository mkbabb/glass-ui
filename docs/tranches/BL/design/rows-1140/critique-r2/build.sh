#!/usr/bin/env bash
# build.sh <ref> <label>: the round 2 critic's builds. Builds the critic's tree (trees/c2,
# its own git root) at <ref> with the lane's harness pages (tools/harness/), as the lane's
# tools/build.sh does for trees/t, and moves the demo build to trees/c2-dist-<label>.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- critique-r2/build.sh cure green
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/c2" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
grep -qx "demo/__anim" "$T/.git/info/exclude" || echo "demo/__anim" >> "$T/.git/info/exclude"
git -C "$T" checkout -q "$REF"
mkdir -p "$T/demo/__anim"
cp -R "$HERE/../tools/harness/." "$T/demo/__anim/"
cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
TS
cd "$T"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
OUT="$HERE/../trees/c2-dist-$LABEL"
[ ! -e "$OUT" ] || { echo "$OUT exists" >&2; exit 3; }
mv "$T/dist-demo" "$OUT"
git -C "$T" status --short
echo "built $REF -> $OUT"
