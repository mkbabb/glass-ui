#!/usr/bin/env bash
# build.sh <tree> <out>: the round-2 critic's build. Copies app/ into <tree>/demo/__critic/,
# wraps the demo entry so /?critic=1 boots the page, builds the demo dist, and moves it
# to <out>. The wrapper and the page are removed from the tree afterwards, so the tree's
# git state is the patch alone. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"; OUT="$2"
cd "$TREE"
cp demo/main.ts demo/main.demo.ts
mkdir -p demo/__critic && cp -R "$HERE/app/." demo/__critic/
cat > demo/main.ts <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("critic")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__critic/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'cd "$TREE"; mv -f demo/main.demo.ts demo/main.ts; rm -rf demo/__critic' EXIT
rm -rf dist-demo
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
rm -rf "$OUT"; mv dist-demo "$OUT"
echo "built: $OUT"
