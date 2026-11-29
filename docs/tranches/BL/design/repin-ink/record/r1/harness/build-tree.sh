#!/usr/bin/env bash
# build-tree.sh <tree-dir>: copies the repin-ink page (app/) into <tree>/demo/__ink/,
# wraps the tree's demo entry so /?ink=1 boots the page and every other URL boots the
# demo unchanged, then builds the demo (dist-demo/). The demo builds from src/ through
# the @glass alias, so no library build is needed.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-tree.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
# The tree is its own git root, so Tailwind's scanner reads the tree's own ignore file.
[ -e "$TREE/.git" ] || git -C "$TREE" init -q
rm -rf "$TREE/demo/__ink"
mkdir -p "$TREE/demo/__ink"
cp -R "$HERE/app/." "$TREE/demo/__ink/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// repin-ink wrapper (build-tree.sh). The demo's own entry is main.demo.ts, unchanged;
// ?ink=1 boots the witness page instead. The page states demo.css's layer order first,
// so a component's own stylesheet chunk cannot name `components` before `base`.
const params = new URLSearchParams(window.location.search);
if (params.get("ink")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__ink/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
echo "built: $TREE/dist-demo"
