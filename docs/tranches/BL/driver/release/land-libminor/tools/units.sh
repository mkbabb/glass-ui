#!/bin/bash
# units.sh <label>: types, the whole unit suite, the package check, the load gate and the entries' names, on the tree as it stands.
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; G=$HOME/.claude/guard/guarded; n=$1; R=$L/readings/head; touch "$L/trees/.building"; trap 'rm -f "$L/trees/.building"' EXIT; while [ -e "$HOME/.claude/guard/DISK-LOW" ] || [ -e "$L/trees/.cr" ] || [ -e "$L/trees/.wk" ]; do sleep 3; done; cd "$T" || exit
$G --timeout 20 -- bash -c "node_modules/.bin/vite build --logLevel warn && npm run -s demo:dist:build -- --logLevel warn" > "$R/$n-build2.log" 2>&1; echo "build $?"
$G --timeout 20 -- npm run -s typecheck > "$R/$n-types.log" 2>&1; echo "types $?"
$G --timeout 40 -- node_modules/.bin/vitest run --maxWorkers=2 > "$R/$n-units.log" 2>&1; echo "units $?"; grep -E '^ *(FAIL|Tests|Test Files) ' "$R/$n-units.log" | sort -u
$G --light -- npm run -s verify:package > "$R/$n-package.log" 2>&1; echo "package $?"; tail -3 "$R/$n-package.log"
$G --light -- npm run -s payload > "$R/$n-payload.log" 2>&1; echo "payload $?"; grep -iE "past|under|no bound|FAIL" "$R/$n-payload.log" | head -40
$G --timeout 40 -- node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$R/$n-browser.log" 2>&1; echo "browser tests $?"; grep -E "^ *(FAIL|Tests|Test Files) " "$R/$n-browser.log" | sort -u
