#!/usr/bin/env bash
# build-tree.sh <tree-dir>
# Copies the repin-leave page (app/) into <tree>/demo/__rl/, wraps the tree's demo entry
# so /?rl=1 boots the page and every other URL boots the demo unchanged, then builds the
# demo (dist-demo/). The demo builds from src/ through the @glass alias.
# REKA_DIR=<a reka-ui 2.11.0 package dir> builds dist-demo-211 on that reka instead.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-tree.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
[ -e "$TREE/.git" ] || git -C "$TREE" init -q
rm -rf "$TREE/demo/__rl"
mkdir -p "$TREE/demo/__rl"
cp -R "$HERE/app/." "$TREE/demo/__rl/"
if [ ! -f "$TREE/demo/main.demo.ts" ]; then
    mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
fi
cat > "$TREE/demo/main.ts" <<'EOT'
// repin-leave wrapper (docs/tranches/BL/design/repin-leave/harness/build-tree.sh). The demo's
// own entry is main.demo.ts, unchanged; ?rl=1 boots the repin-leave page instead. The page
// states demo.css's own layer order first, as the phone-scroll harness does.
const params = new URLSearchParams(window.location.search);
if (params.get("rl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__rl/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
if [ -n "${REKA_DIR:-}" ]; then
    cp "$HERE/vite.reka211.config.ts" demo/vite.reka211.config.ts
    node node_modules/vite/bin/vite.js build --config demo/vite.reka211.config.ts --logLevel warn
    echo "built: $TREE/dist-demo-211 (reka from $REKA_DIR)"
else
    node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
    echo "built: $TREE/dist-demo"
fi
