#!/usr/bin/env bash
# build.sh <ref> <label> ...: the demo with the harness pages, built at each <ref> of trees/t into trees/dist-<label>.  A label is base or cure, or cure-<line>.
# Run under the guard: ~/.claude/guard/guarded --timeout 30 -- tools/build.sh cure cure
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
while [ $# -ge 2 ]; do
    git -C "$T" checkout -q "$1"
    D=$T/demo/__names; mkdir -p "$D/side"; cp -R "$S/tools/harness/common/." "$D/"; cp -R "$S/tools/harness/${2%%-*}/." "$D/side/"
    git -C "$T" show "$1:demo/main.ts" > "$T/demo/main.demo.ts"
    echo 'export const demo = true;' >> "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__names/entry").then((m) => m.boot(c, params));
else void import("./main.demo").then((m) => document.documentElement.toggleAttribute("data-demo", m.demo));
TS
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn --outDir "$S/trees/dist-$2" --emptyOutDir ) || { git -C "$T" show "$1:demo/main.ts" > "$T/demo/main.ts"; exit 1; }
    git -C "$T" rev-parse "$1^{tree}" > "$S/trees/dist-$2/tree.txt"
    git -C "$T" show "$1:demo/main.ts" > "$T/demo/main.ts"; rm -f "$T/demo/main.demo.ts"; rm -r "$D"
    echo "built $1 ($(git -C "$T" rev-parse --short "$1")) -> trees/dist-$2 $(du -sh "$S/trees/dist-$2" | cut -f1)"
    shift 2
done
git -C "$T" status --short
