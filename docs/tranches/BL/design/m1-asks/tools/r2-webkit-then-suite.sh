#!/usr/bin/env bash
# r2-webkit-then-suite.sh: round 2's WebKit readings (the boundary probe, then the dock witness
# over the three trees) in one call under the WebKit lock, then the full vitest suite on the
# cure tree, then the test typecheck (the Firefox dock witness rides after WebKit). Serial, so this seat runs one heavy run at a time.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
G="$HOME/.claude/guard/guarded"
R="$DIR/readings"
cd "$DIR" || exit 2
# The boundary probe and the base and round-1 trees were read at 21:31 (r2-boundary-webkit.json,
# r2-dock-webkit.json); after the drag entry left the forget set, the cure is read again alone.
TREES="cure:r2-work" "$G" --exclusive webkit --timeout 15 -- "$HERE/r2-run.sh" "$HERE/r2-dock-witness.mjs" webkit "$R/r2-dock-webkit-cure.json" > "$R/r2-webkit-cure.log" 2>&1
echo "webkit rc=$?" >> "$R/r2-webkit-cure.log"
"$G" --timeout 15 -- "$HERE/r2-run.sh" "$HERE/r2-dock-witness.mjs" firefox "$R/r2-dock-firefox.json" > "$R/r2-dock-firefox.log" 2>&1
echo "firefox rc=$?" >> "$R/r2-dock-firefox.log"
cd "$DIR/trees/r2-work" || exit 2
"$G" --timeout 40 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > "$R/r2-vitest-cure-full.log" 2>&1
echo "vitest rc=$?" >> "$R/r2-vitest-cure-full.log"
"$G" --timeout 30 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$R/r2-typecheck-test.log" 2>&1
echo "typecheck-test rc=$?" >> "$R/r2-typecheck-test.log"
