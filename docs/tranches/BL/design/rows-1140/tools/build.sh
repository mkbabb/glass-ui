#!/usr/bin/env bash
# build.sh <ref> <label>
# Builds the lane's one tree (trees/t, its own git root) at <ref> with the harness pages:
# checks out <ref> in the tree, copies tools/harness/ into demo/__anim/, wraps the demo
# entry so /?c=<name> boots a harness page, builds the demo and moves it to
# trees/dist-<label>. The demo entry is put back from the ref afterwards. Run under the
# guard:  ~/.claude/guard/guarded --timeout 20 -- tools/build.sh cure green
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/t" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
grep -qx "demo/__anim" "$T/.git/info/exclude" || echo "demo/__anim" >> "$T/.git/info/exclude"
git -C "$T" checkout -q "$REF"
mkdir -p "$T/demo/__anim"
cp -R "$HERE/harness/." "$T/demo/__anim/"
cat > "$T/demo/main.ts" <<'TS'
// Harness wrapper (rows-1140 tools/build.sh). ?c=<name> boots a harness page; otherwise
// the demo's own entry, which this build does not use.
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
TS
cd "$T"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
OUT="$HERE/../trees/dist-$LABEL"
# A build replaces the label's last one; the films that read it are in readings/.
if [ -d "$OUT" ]; then rm -r "$OUT"; fi
mv "$T/dist-demo" "$OUT"
git -C "$T" status --short
echo "built $REF -> $OUT"
