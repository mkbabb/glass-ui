#!/usr/bin/env bash
# build-tree.sh <tree-dir> <out-dir-name>: copies the critic's page (app/) into
# <tree>/demo/__crit/, wraps the demo entry so /?crit=1 boots it, and builds the demo
# into <tree>/<out-dir-name>. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
OUT="${2:-dist-demo}"
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
rm -rf "$TREE/demo/__crit"
mkdir -p "$TREE/demo/__crit"
cp -R "$HERE/app/." "$TREE/demo/__crit/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("crit")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__crit/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/$OUT" --emptyOutDir
echo "built: $TREE/$OUT"
