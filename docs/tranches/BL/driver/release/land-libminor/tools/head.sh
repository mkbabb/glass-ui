#!/bin/bash
# head.sh <label> [pages]: the library, the demo and all six witness pages over the tree as it stands. Waits for this seat's own browser run to end first.
set -uo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; G=$HOME/.claude/guard/guarded; n=$1; R=$L/readings/head; mkdir -p "$R"
touch "$L/trees/.building"; trap 'rm -f "$L/trees/.building"' EXIT; while [ -e "$L/trees/.cr" ] || [ -e "$L/trees/.wk" ]; do sleep 3; done
cd "$T" || exit 2; git -C "$T" log -1 --format='%h %s' > "$R/$n.txt"
$G --timeout 20 -- node_modules/.bin/vite build --logLevel warn > "$R/$n-build.log" 2>&1; echo "$n build $?"
$G --timeout 20 -- npm run -s demo:dist:build -- --logLevel warn > "$R/$n-demo.log" 2>&1; echo "$n demo $?"
for d in upkeep parts; do mkdir -p "$L/w/$d/trees/pkg-$n"; rsync -a --delete dist package.json MIGRATION.md README.md "$L/w/$d/trees/pkg-$n/"; done
mkdir -p "$L/w/a11y/trees/out-$n"; rsync -a --delete dist-demo/ "$L/w/a11y/trees/out-$n/demo/"
for l in ${2:-upkeep material a11y defaults parts tile cures}; do bash "$L/tools/page.sh" "$l" "$n"; done
