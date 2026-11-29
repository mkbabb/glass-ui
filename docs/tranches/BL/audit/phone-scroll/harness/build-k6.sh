#!/usr/bin/env bash
# build-k6.sh <tree-dir>: the round-6 critic's build. build-r8.sh's, with the critic's page
# (critic-r6/) beside the record's page (?ps=1) and the build's hosts page (?r8=1); ?k6=1
# boots the critic's. The tree must be fresh (no demo/__phone yet). Run under the guard:
#   ~/.claude/guard/guarded --timeout 20 -- ./build-k6.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] && [ -e "$TREE/node_modules" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/demo/__phone" ] && { echo "not fresh: $TREE" >&2; exit 2; }
[ -e "$TREE/.git" ] || git -C "$TREE" init -q
mkdir -p "$TREE/demo/__phone" "$TREE/demo/__hosts" "$TREE/demo/__critic6"
cp -R "$HERE/app/." "$TREE/demo/__phone/"
cp -R "$HERE/hosts-r8/." "$TREE/demo/__hosts/"
cp -R "$HERE/critic-r6/." "$TREE/demo/__critic6/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// phone-scroll wrapper: build-r8.sh's, with the round-6 critic's page on ?k6=1.
const params = new URLSearchParams(window.location.search);
if (params.get("ps") || params.get("r8") || params.get("k6")) {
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
    if (params.get("k6")) void import("./__critic6/entry").then((m) => m.boot());
    else if (params.get("r8")) void import("./__hosts/entry").then((m) => m.boot());
    else void import("./__phone/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts
echo "built: $TREE/dist-demo"
