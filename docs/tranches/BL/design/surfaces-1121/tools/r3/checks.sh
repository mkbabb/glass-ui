#!/usr/bin/env bash
# checks.sh <tree>: on a round 3 tree, the units for the files row 225 touches (configurator,
# easing) with the card folder beside them, vue-tsc over the source, then the library build and
# its packed bytes against .bundle-ratchet. dist and the pack are removed after.
#   guarded --timeout 30 -- bash tools/r3/checks.sh r3
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
N="$1"; T=$L/trees/$N; O=$L/readings/r3; PACK=$L/cache/pack-$N
test -d "$T/src"; cd "$T"
echo "== $(date +%T) units"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/configurator tests/components/easing.contract.test.ts tests/components/card > "$O/units-$N.log" 2>&1 || true
grep -E "FAIL|Test Files|Tests " "$O/units-$N.log" | sort -u | tail -12
echo "== $(date +%T) vue-tsc"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$O/typecheck-src-$N.log" 2>&1 && echo "src clean" || { echo "src errors"; grep -c "error TS" "$O/typecheck-src-$N.log"; }
echo "== $(date +%T) build and pack"
mkdir -p "$PACK"
node node_modules/vite/bin/vite.js build --logLevel error > "$PACK/build.log" 2>&1 && echo "build rc=0" || { echo "build failed"; tail -5 "$PACK/build.log"; }
npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack failed"
tgz=$(ls "$PACK"/*.tgz | head -1)
bytes=$(tar -xOzf "$tgz" | wc -c | tr -d ' ')
echo "unpacked bytes $bytes; .bundle-ratchet $(cat .bundle-ratchet); difference $(( bytes - $(cat .bundle-ratchet) ))"
grep -c "wrap-anywhere" dist/*.css 2>/dev/null | head -3 || true
rm -rf "$T/dist" "$PACK"
echo "== $(date +%T) done"
