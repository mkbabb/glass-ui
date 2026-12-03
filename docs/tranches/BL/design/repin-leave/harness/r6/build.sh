#!/usr/bin/env bash
# build.sh (repin-leave round 6; the round-5 critic's critic5/build.sh with harness/r6/app as the c3 page) <tree-dir>: copies round 2's page (harness/r2/app) into <tree>/demo/__rl/ and round
# 5's page (harness/r5/app: the round-4 critic's page and three layouts) into
# <tree>/demo/__c3/, wraps the tree's demo entry so
# /?rl=1 boots round 2's page, /?rl=1&c3=1 the critic's, and every other URL the demo
# unchanged, then builds the demo (dist-demo/) from src/ through the @glass alias.
# REKA_DIR=<a reka-ui 2.11.0 package dir> builds dist-demo-211 on that reka instead.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build.sh <tree>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RL="$HERE/../.."
TREE="$(cd "$1"; pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
rm -rf "$TREE/demo/__rl" "$TREE/demo/__c3"
mkdir -p "$TREE/demo/__rl" "$TREE/demo/__c3"
cp -R "$RL/harness/r2/app/." "$TREE/demo/__rl/"
cp -R "$RL/harness/r6/app/." "$TREE/demo/__c3/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// repin-leave wrapper (docs/tranches/BL/design/repin-leave/harness/r6/build.sh). The demo's
// own entry is main.demo.ts, unchanged; ?rl=1 boots a repin-leave page instead (c3=1 round
// 5's). The page states demo.css's own layer order first.
const params = new URLSearchParams(window.location.search);
if (params.get("rl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    const page = params.get("c3") ? import("./__c3/entry") : import("./__rl/entry");
    void page.then((m) => m.boot());
} else void import("./main.demo");
EOT
cd "$TREE"
if [ -n "${REKA_DIR:-}" ]; then
    cp "$RL/harness/r2/vite.reka211.config.ts" demo/vite.reka211.config.ts
    node node_modules/vite/bin/vite.js build --config demo/vite.reka211.config.ts --logLevel warn
    echo "built: $TREE/dist-demo-211 (reka from $REKA_DIR)"
else
    node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
    echo "built: $TREE/dist-demo"
fi
