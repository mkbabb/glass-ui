#!/usr/bin/env bash
# build.sh <ref> <label> [<ref> <label> ...]
# The critic's round-1 build: checks out <ref> in the critic's tree (trees/crit, its own
# git root), copies the lane's harness (tools/harness) and the critic's pages into
# demo/__hint, wraps the demo entry as the lane's build.sh does, builds the demo with the
# stack's pinned packages, and moves it to trees/crit-dist-<label>. The entry is put back.
# Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
LANE="$(cd "$HERE/../.." && pwd)"
T="$LANE/trees/crit"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
for x in demo/__hint demo/main.demo.ts dist-demo; do grep -qx "$x" "$T/.git/info/exclude" || echo "$x" >> "$T/.git/info/exclude"; done
while [ $# -ge 2 ]; do
    REF="$1"; LABEL="$2"; shift 2
    git -C "$T" checkout -q "$REF"
    if [ -d "$T/demo/__hint" ]; then rm -r "$T/demo/__hint"; fi
    mkdir -p "$T/demo/__hint"
    cp -R "$LANE/tools/harness/." "$T/demo/__hint/"
    cp "$HERE/pages/"*.vue "$T/demo/__hint/pages/"
    if ! git -C "$T" show "$REF:src/composables/motion/core/index.ts" | grep -q useStripOverflow; then
        rm "$T/demo/__hint/pages/rail.vue" "$T/demo/__hint/pages/critrail.vue"
    fi
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__hint/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$HERE/vite.crit.config.mts" --logLevel error )
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
    rm -f "$T/demo/main.demo.ts"
    rm -r "$T/demo/__hint"
    OUT="$LANE/trees/crit-dist-$LABEL"
    if [ -d "$OUT" ]; then rm -r "$OUT"; fi
    mv "$T/dist-demo" "$OUT"
    echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
done
git -C "$T" status --short
