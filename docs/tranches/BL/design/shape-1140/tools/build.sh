#!/usr/bin/env bash
# build.sh <ref> <label> [<ref> <label> ...]
# A ref on the 11.4.0 stack (any ref but master, v11.3.0) builds with the stack's pinned
# keyframes.js and value.js (tools/vite.demo.stack.config.mts).
# Builds the lane's one tree (trees/t, its own git root) at each <ref> with the harness
# pages: checks out <ref> in the tree, copies tools/harness/ into demo/__shape/, wraps
# the demo entry so /?c=<name> boots a harness page and any other URL boots the demo,
# builds the demo and moves it to trees/dist-<label>. The entry is put back from the ref
# afterwards. Run under the guard:
#   ~/.claude/guard/guarded --timeout 30 -- tools/build.sh master base cure cure
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/t" && pwd)"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
for x in demo/__shape demo/main.demo.ts dist-demo; do grep -qx "$x" "$T/.git/info/exclude" || echo "$x" >> "$T/.git/info/exclude"; done
while [ $# -ge 2 ]; do
    REF="$1"; LABEL="$2"; shift 2
    git -C "$T" checkout -q "$REF"
    rm -rf "$T/demo/__shape"; mkdir -p "$T/demo/__shape"
    cp -R "$HERE/harness/." "$T/demo/__shape/"
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'TS'
// Harness wrapper (shape-1140 tools/build.sh). ?c=<name> boots a harness page; any other
// URL boots the demo's own entry.
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__shape/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
    CFG="$HERE/vite.demo.base.config.mts"
    [ "$REF" = master ] || CFG="$HERE/vite.demo.stack.config.mts"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$CFG" --logLevel warn )
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
    rm -f "$T/demo/main.demo.ts"
    # The harness leaves the tree with the build, so a unit run there never reads it.
    rm -r "$T/demo/__shape"
    OUT="$HERE/../trees/dist-$LABEL"
    if [ -d "$OUT" ]; then rm -r "$OUT"; fi
    mv "$T/dist-demo" "$OUT"
    echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
done
git -C "$T" status --short
