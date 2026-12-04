#!/usr/bin/env bash
# build-tree.sh <tree-dir> (critic, round 9): the builder's witness page (copied unchanged from
# harness-r9/app into harness-k9/app) into <tree>/demo/__am/, the demo entry wrapped so ?am=<mode>
# boots the page, then the demo built (dist-demo/). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
[ -f "$TREE/package.json" ] && [ -e "$TREE/node_modules" ] && [ -d "$TREE/.git" ]
rm -rf "$TREE/demo/__am"
mkdir -p "$TREE/demo/__am"
cp -R "$HERE/app/." "$TREE/demo/__am/"
[ -f "$TREE/demo/main.demo.ts" ] || mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("am")) void import("./__am/entry").then((m) => m.boot());
else void import("./main.demo");
EOT
cd "$TREE"
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts > /dev/null
echo "built: $TREE/dist-demo"
