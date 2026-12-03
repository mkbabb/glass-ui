#!/usr/bin/env bash
# build.sh (the round-7 critic) <tree-dir> [<out>]: harness/r6/build.sh with this seat's page
# (critic7/app: round 2's page plus `cut=<ms>`) as /?rl=1 and round 6's page as /?rl=1&c3=1.
# Builds the demo to dist-demo, then moves it to <out> when one is named.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build.sh <tree> [<out>]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RL="$HERE/.."
TREE="$(cd "$1" && pwd)"
OUT="${2:-}"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
rm -rf "$TREE/demo/__rl" "$TREE/demo/__c3"
mkdir -p "$TREE/demo/__rl" "$TREE/demo/__c3"
cp -R "$HERE/app/." "$TREE/demo/__rl/"
cp -R "$RL/harness/r6/app/." "$TREE/demo/__c3/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// repin-leave wrapper (docs/tranches/BL/design/repin-leave/critic7/build.sh). The demo's own
// entry is main.demo.ts, unchanged; ?rl=1 boots a repin-leave page instead (c3=1 round 6's).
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
rm -rf dist-demo
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn
if [ -n "$OUT" ]; then rm -rf "$OUT"; mv dist-demo "$OUT"; fi
echo "built: $TREE/${OUT:-dist-demo}"
