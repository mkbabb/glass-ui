#!/usr/bin/env bash
# build.sh <ref> <label> [...]: the demo with the harness pages, built at each <ref> of trees/t into trees/dist-<label>.
# Run under the guard: ~/.claude/guard/guarded --timeout 30 -- tools/build.sh cure cure
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
while [ $# -ge 2 ]; do
    git -C "$T" checkout -q "$1"
    rm -rf "$T/demo/__scroll"; mkdir -p "$T/demo/__scroll"; cp -R "$S/tools/harness/." "$T/demo/__scroll/"
    git -C "$T" show "$1:demo/main.ts" > "$T/demo/main.demo.ts"
    echo 'export const demo = true;' >> "$T/demo/main.demo.ts" # read below, or the build shakes the demo out
    cat > "$T/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__scroll/entry").then((m) => m.boot(c, params));
else void import("./main.demo").then((m) => document.documentElement.toggleAttribute("data-demo", m.demo));
TS
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn )
    git -C "$T" show "$1:demo/main.ts" > "$T/demo/main.ts"; rm -f "$T/demo/main.demo.ts"; rm -r "$T/demo/__scroll"
    if [ -d "$S/trees/dist-$2" ]; then rm -r "$S/trees/dist-$2"; fi
    mv "$T/dist-demo" "$S/trees/dist-$2"
    echo "built $1 ($(git -C "$T" rev-parse --short "$1")) -> trees/dist-$2 $(du -sh "$S/trees/dist-$2" | cut -f1)"
    shift 2
done
git -C "$T" status --short
