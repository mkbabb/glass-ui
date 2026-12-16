#!/usr/bin/env bash
# build.sh <ref> <label> [...]: builds trees/crit3 at <ref> with the build seat's harness
# (tools/harness) and the critic's page (critique-r3/tools/pages/crit3.vue) into
# trees/c3-dist-<label>. The tree's demo entry is put back afterwards. Run under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
L="$(cd "$HERE/../.." && pwd)"
T="$L/trees/crit3"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
while [ $# -ge 2 ]; do
    REF="$1"; LABEL="$2"; shift 2
    git -C "$T" checkout -q "$REF"
    if [ -d "$T/demo/__hint" ]; then rm -r "$T/demo/__hint"; fi
    mkdir -p "$T/demo/__hint/pages"
    cp "$L/tools/harness/entry.ts" "$T/demo/__hint/"
    cp "$L/tools/harness/pages/hints.vue" "$L/tools/harness/pages/flip.vue" "$T/demo/__hint/pages/"
    cp "$HERE/pages/crit3.vue" "$T/demo/__hint/pages/"
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__hint/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
    CFG=demo/vite.demo-dist.config.ts
    [ "$REF" = master ] || CFG="$HERE/vite.stack.mts"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$CFG" --logLevel warn )
    git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts"
    rm -f "$T/demo/main.demo.ts"
    rm -r "$T/demo/__hint"
    OUT="$L/trees/c3-dist-$LABEL"
    if [ -d "$OUT" ]; then rm -r "$OUT"; fi
    mv "$T/dist-demo" "$OUT"
    echo "built $REF -> $OUT ($(du -sh "$OUT" | cut -f1))"
done
git -C "$T" status --short
