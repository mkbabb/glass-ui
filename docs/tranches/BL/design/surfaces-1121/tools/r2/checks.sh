#!/usr/bin/env bash
# checks.sh: on trees/r2, the units round 1 ran (the shared overlay, card, command, dialog, sheet,
# toast, the keyboard composables and styles) with the motion composables beside them,
# then vue-tsc over the source and the tests, then the library build, its packed bytes against
# .bundle-ratchet and the units that read the built dist. dist and the pack are removed after.
#   guarded --timeout 40 -- bash tools/r2/checks.sh
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
T=$L/trees/r2; O=$L/readings/r2; PACK=$L/cache/pack-r2
test -d "$T/src"; cd "$T"
echo "== $(date +%T) units"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/_shared tests/components/card tests/components/command tests/components/command.contract.test.ts tests/components/dialog tests/components/sheet tests/components/toast.contract.test.ts tests/components/toast.queue.test.ts tests/composables/useKeyboardShortcuts.test.ts tests/composables/useKeyboardShortcuts.server.test.ts tests/composables/motion tests/styles > "$O/units-r2.log" 2>&1 || true
grep -E "FAIL|Test Files|Tests " "$O/units-r2.log" | sort -u | tail -20
echo "== $(date +%T) vue-tsc"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$O/typecheck-src-r2.log" 2>&1 && echo "src clean" || { echo "src errors"; grep -c "error TS" "$O/typecheck-src-r2.log"; }
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$O/typecheck-test-r2.log" 2>&1 && echo "tests clean" || { echo "tests errors:"; grep "error TS" "$O/typecheck-test-r2.log" | head -5; }
echo "== $(date +%T) build and pack"
mkdir -p "$PACK"
node node_modules/vite/bin/vite.js build --logLevel error > "$PACK/build.log" 2>&1 && echo "build rc=0" || { echo "build failed"; tail -5 "$PACK/build.log"; }
npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack failed"
tgz=$(ls "$PACK"/*.tgz | head -1)
bytes=$(tar -xOzf "$tgz" | wc -c | tr -d ' ')
echo "unpacked bytes $bytes; .bundle-ratchet $(cat .bundle-ratchet); difference $(( bytes - $(cat .bundle-ratchet) ))"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts tests/styles/backdrop-prefix-normalization.test.ts > "$O/dist-units-r2.log" 2>&1 || true
grep -E "FAIL|Test Files|Tests " "$O/dist-units-r2.log" | sort -u | tail -6
rm -rf "$T/dist" "$PACK"
echo "== $(date +%T) done"
