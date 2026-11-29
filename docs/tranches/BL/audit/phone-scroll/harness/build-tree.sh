#!/usr/bin/env bash
# build-tree.sh <tree-dir>
# Copies the phone-scroll page (app/) into <tree>/demo/__phone/, wraps the tree's demo
# entry so /?ps=1 boots the page and every other URL boots the demo unchanged, then
# builds the demo (dist-demo/). The demo builds from src/ through the @glass alias, so no
# library build is needed.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-tree.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
# The tree is its own git root (no commit), so Tailwind's scanner reads the tree's own
# ignore file and not one above it: a parent rule that ignores the tree's files leaves
# every utility class in the components and on the page ungenerated.
[ -e "$TREE/.git" ] || git -C "$TREE" init -q

rm -rf "$TREE/demo/__phone"
mkdir -p "$TREE/demo/__phone"
cp -R "$HERE/app/." "$TREE/demo/__phone/"

if [ ! -f "$TREE/demo/main.demo.ts" ]; then
    mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
fi
cat > "$TREE/demo/main.ts" <<'EOF'
// phone-scroll wrapper (docs/tranches/BL/audit/phone-scroll/harness/build-tree.sh). The
// demo's own entry is main.demo.ts, unchanged; ?ps=1 boots the phone-scroll page instead.
// The page states demo.css's own layer order first (Tailwind's `properties`, then the
// library's line): a component's own stylesheet chunk loads ahead of demo.css and would
// otherwise name `components` before `base`, so the reset would beat every component rule.
// The sixth pass adds ?rootbar= (below).
const params = new URLSearchParams(window.location.search);
if (params.get("ps")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    // ?rootbar=styled|thin styles the root's scroll bar before the page grows tall, so the
    // engine draws the bar it will keep (WebKit does not redraw a bar styled later).
    const rootbar = params.get("rootbar");
    if (rootbar) {
        const bar = document.createElement("style");
        bar.textContent = rootbar === "thin"
            ? "html{scrollbar-width:thin}"
            : "html::-webkit-scrollbar{width:15px}html::-webkit-scrollbar-thumb{background:#888}";
        document.head.append(bar);
    }
    void import("./__phone/entry").then((m) => m.boot());
} else void import("./main.demo");
EOF

cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
echo "built: $TREE/dist-demo"
