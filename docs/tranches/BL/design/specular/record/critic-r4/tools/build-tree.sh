#!/usr/bin/env bash
# build-tree.sh <tree-dir>: the build seat's harness/r3/build-tree.sh with this folder's app/
# (round 3's Page.vue and Page3.vue unchanged, and Page4.vue for ?sp=4). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
# The tree is its own git root, so Tailwind's scanner reads the tree's own ignore file.
[ -e "$TREE/.git" ] || git -C "$TREE" init -q

rm -rf "$TREE/demo/__spec"
mkdir -p "$TREE/demo/__spec"
cp -R "$HERE/app/." "$TREE/demo/__spec/"

if [ ! -f "$TREE/demo/main.demo.ts" ]; then
    mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
fi
cat > "$TREE/demo/main.ts" <<'EOF'
// specular witness wrapper (docs/tranches/BL/design/specular/harness/build-tree.sh). The
// demo's own entry is main.demo.ts, unchanged; ?sp=1 boots the witness page instead.
const params = new URLSearchParams(window.location.search);
if (params.get("sp")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__spec/entry").then((m) => m.boot());
} else void import("./main.demo");
EOF

cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
echo "built: $TREE/dist-demo"
