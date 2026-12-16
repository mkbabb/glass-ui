#!/usr/bin/env bash
# swap.sh: builds a tree (trees/critic: v11.3.0 with cure.patch on a `cure` branch) with the
# build seat's harness (tools/harness) and the swap variant of the hero
# (critique-r1/probe/carousel-hero.swap.vue), then films the swap cell in Chromium.
# It launches a browser, so it runs in the guard's browser pool:
#   ~/.claude/guard/guarded --timeout 30 -- critique-r1/swap.sh chromium
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$(cd "$HERE/.." && pwd)"
C="$R/trees/critic"
[ -d "$C/.git" ] || { echo "no tree at $C" >&2; exit 2; }
[ "$(git -C "$C" rev-parse --abbrev-ref HEAD)" = cure ] || { echo "tree not on cure" >&2; exit 2; }
OUT="$R/trees/critic-dist-green"
if [ ! -d "$OUT" ]; then
    mkdir -p "$C/demo/__anim" && cp -R "$R/tools/harness/." "$C/demo/__anim/"
    cp "$HERE/probe/carousel-hero.swap.vue" "$C/demo/__anim/mounts/carousel-hero.vue"
    cat > "$C/demo/main.ts" <<'TS'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
TS
    cd "$C" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
    mv "$C/dist-demo" "$OUT"
fi
git -C "$C" show cure:demo/main.ts > "$C/demo/main.ts"
node "$HERE/witness.mjs" --dist "$OUT" --engine "${1:-chromium}" --label swap --cells swap
