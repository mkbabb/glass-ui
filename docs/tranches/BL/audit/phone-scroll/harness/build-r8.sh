#!/usr/bin/env bash
# build-r8.sh <tree-dir>: build-tree.sh's build, with round 6's hosts page (hosts-r8/)
# copied in beside the record's page. ?ps=1 boots the record's page as before; ?r8=1 boots
# the hosts page. Run under the guard:
#   ~/.claude/guard/guarded --timeout 20 -- ./build-r8.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] && [ -e "$TREE/node_modules" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/.git" ] || git -C "$TREE" init -q
rm -rf "$TREE/demo/__phone" "$TREE/demo/__hosts"
mkdir -p "$TREE/demo/__phone" "$TREE/demo/__hosts"
cp -R "$HERE/app/." "$TREE/demo/__phone/"
cp -R "$HERE/hosts-r8/." "$TREE/demo/__hosts/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// phone-scroll wrapper: build-tree.sh's, with round 6's hosts page on ?r8=1.
const params = new URLSearchParams(window.location.search);
if (params.get("ps") || params.get("r8")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    const rootbar = params.get("rootbar");
    if (rootbar) {
        const bar = document.createElement("style");
        bar.textContent = rootbar === "thin"
            ? "html{scrollbar-width:thin}"
            : "html::-webkit-scrollbar{width:15px}html::-webkit-scrollbar-thumb{background:#888}";
        document.head.append(bar);
    }
    if (params.get("r8")) void import("./__hosts/entry").then((m) => m.boot());
    else void import("./__phone/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
echo "built: $TREE/dist-demo"
