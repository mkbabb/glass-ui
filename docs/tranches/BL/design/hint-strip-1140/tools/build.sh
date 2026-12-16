#!/usr/bin/env bash
# build.sh <ref> <label> [<ref> <label> ...]
# Builds the lane's one tree (trees/t, its own git root) at each <ref> with the harness
# pages: checks out <ref> in the tree, copies tools/harness/ into demo/__hint/ (leaving
# out the rail page where the ref does not export useStripOverflow), wraps the demo entry
# so /?c=<page> boots a harness page and any other URL boots the demo, builds the demo
# and moves it to trees/dist-<label>. The entry is put back from the ref afterwards.
# master (v11.3.0) builds with its own config; a ref on the 11.4.0 stack builds with the
# stack's pinned keyframes.js and value.js (tools/vite.demo.stack.config.mts).
# Run under the guard: ~/.claude/guard/guarded --timeout 30 -- tools/build.sh cure cure
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../trees/t" && pwd)"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
for x in demo/__hint demo/main.demo.ts dist-demo; do grep -qx "$x" "$T/.git/info/exclude" || echo "$x" >> "$T/.git/info/exclude"; done
while [ $# -ge 2 ]; do
    REF="$1"; LABEL="$2"; shift 2
    git -C "$T" checkout -q "$REF"
    if [ -d "$T/demo/__hint" ]; then rm -r "$T/demo/__hint"; fi
    mkdir -p "$T/demo/__hint"
    cp -R "$HERE/harness/." "$T/demo/__hint/"
    if ! git -C "$T" show "$REF:src/composables/motion/core/index.ts" | grep -q useStripOverflow; then
        rm "$T/demo/__hint/pages/rail.vue" "$T/demo/__hint/pages/dir-rail.vue"
    fi
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'TS'
// Harness wrapper (hint-strip-1140 tools/build.sh). ?c=<page> boots a harness page; any
// other URL boots the demo's own entry.
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__hint/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
    CFG=demo/vite.demo-dist.config.ts
    [ "$REF" = master ] || CFG="$HERE/vite.demo.stack.config.mts"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$CFG" --logLevel warn )
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
    rm -f "$T/demo/main.demo.ts"
    # The harness leaves the tree with the build, so a unit run there never reads it.
    rm -r "$T/demo/__hint"
    OUT="$HERE/../trees/dist-$LABEL"
    if [ -d "$OUT" ]; then rm -r "$OUT"; fi
    mv "$T/dist-demo" "$OUT"
    echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
done
git -C "$T" status --short
