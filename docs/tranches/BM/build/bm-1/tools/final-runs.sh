#!/usr/bin/env bash
# Round 2's closing runs, one heavy run at a time: the witness on the cure and the base in each
# engine, the dock's and the sheet's own tests, the whole browser suite on the cure, each part
# of the cure taken out in turn, the library's bytes on each side, the unit suite on each side
# and the types. Each run goes through the guard.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
W=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
for side in cure base; do
    for eng in chromium webkit; do
        echo "== witness $side $eng"; "$L/tools/witness.sh" "$side" "$eng" r2 "$W"
    done
done
for eng in chromium webkit; do
    echo "== dock-host and sheet-flip, cure $eng"
    "$L/tools/witness.sh" cure "$eng" r2-final tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts
done
echo "== each part taken out"; "$L/tools/mutants.sh" chromium
for eng in chromium webkit; do
    echo "== browser suite, cure $eng"; "$L/tools/witness.sh" cure "$eng" r2-suite
done
echo "== bytes"; "$L/tools/bytes.sh" cure; "$L/tools/bytes.sh" base
U=$L/readings/r2-unit; mkdir -p "$U"
echo "== unit suite, cure"
(cd "$T" && ~/.claude/guard/guarded --timeout 30 -- npx vitest run --maxWorkers=2 > "$U/unit-cure.log" 2>&1)
grep -E "Test Files|Tests " "$U/unit-cure.log" | tail -2
echo "== unit suite, base"; "$L/tools/unit-base.sh" "$U/unit-base.log"
echo "== types, cure"
(cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- bash -c 'npx vue-tsc --noEmit; echo "src exit $?"; npx vue-tsc --noEmit -p tsconfig.test.json; echo "tests exit $?"' > "$U/types-cure.log" 2>&1)
grep exit "$U/types-cure.log"
echo "== final runs done"
