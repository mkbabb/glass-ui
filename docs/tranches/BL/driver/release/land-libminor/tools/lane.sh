#!/bin/bash
# lane.sh <lane>: at that lane's last commit on branch land: the library, the demo, the types, and the unit files the lane touches; then its witness page.
set -uo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; G=$HOME/.claude/guard/guarded; l=$1; R=$L/readings/lanes; mkdir -p "$R"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
C=$(git -C "$T" log land --format='%H %s' | grep " $l/" | head -1 | cut -d' ' -f1); F=$(git -C "$T" log land --format='%H %s' | grep " $l/" | tail -1 | cut -d' ' -f1)
git -C "$T" checkout -q --detach "$C" || exit 2; cd "$T" || exit 2
$G --timeout 20 -- node_modules/.bin/vite build --logLevel warn > "$R/$l-build.log" 2>&1; echo "$l build $? $(date +%H:%M:%S)"
$G --timeout 20 -- npm run -s demo:dist:build -- --logLevel warn > "$R/$l-demo.log" 2>&1; echo "$l demo $? $(date +%H:%M:%S)"
$G --timeout 20 -- npm run -s typecheck > "$R/$l-types.log" 2>&1; echo "$l types $? $(date +%H:%M:%S)"
U=$(git -C "$T" diff --name-only --diff-filter=AM "$F~1" "$C" -- tests | grep -E '\.(test|spec)\.ts$' | grep -v browser)
$G --timeout 30 -- node_modules/.bin/vitest run --maxWorkers=2 $U > "$R/$l-units.log" 2>&1; echo "$l units $? $(date +%H:%M:%S)"; grep -E '^ *(FAIL|Tests|Test Files) ' "$R/$l-units.log" | sort -u
for d in upkeep parts; do mkdir -p "$L/w/$d/trees/pkg-$l"; rsync -a --delete dist package.json MIGRATION.md README.md "$L/w/$d/trees/pkg-$l/"; done
mkdir -p "$L/w/a11y/trees/out-$l"; rsync -a --delete dist-demo/ "$L/w/a11y/trees/out-$l/demo/"
bash "$L/tools/page.sh" "$l" "$l"
