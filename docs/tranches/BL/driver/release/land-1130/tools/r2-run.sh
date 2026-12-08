#!/usr/bin/env bash
# r2-run.sh <chromium|webkit|unit> <state...>: round 2's witnesses on trees/r2 (the head's tests,
# a git archive made its own git root), with src at each state's tag: fix (the round-2 head),
# r1 (round 1's head, d4f549d19), base (v11.2.2). Run under guarded by the caller.
set -euo pipefail
ENGINE="$1"; shift
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r2"
O="$R/readings/r2"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
mkdir -p "$O"
restore() {
    git -C "$T" checkout -q fix -- src
    git -C "$T" clean -fdq -- src
    git -C "$T" diff --quiet fix -- src
}
cd "$T"
trap restore EXIT
for state in "$@"; do
    restore
    if [ "$state" != fix ]; then
        git -C "$T" diff --name-only --diff-filter=A "$state" fix -- src | while read -r f; do rm "$T/$f"; done
        git -C "$T" checkout -q "$state" -- src
    fi
    echo "$(date +%H:%M:%S) $ENGINE $state"
    if [ "$ENGINE" = unit ]; then
        npx vitest run --maxWorkers=2 tests/components/custom/constellation/Constellation.rerender.test.ts \
            > "$O/unit-$state-constellation.txt" 2>&1 || true
        npx vitest run --maxWorkers=2 tests/gates/dev-warnings.test.ts -t "reads no import.meta.env" \
            > "$O/unit-$state-dev-src.txt" 2>&1 || true
        continue
    fi
    export GLASS_BROWSER="$ENGINE"
    npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
        tests/components/_shared/shadow-root.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts \
        > "$O/$ENGINE-$state-witness.txt" 2>&1 || true
    R2_OUT="$O/$ENGINE-$state-flip-read.json" npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
        tests/r2/flip-read.browser.test.ts > "$O/$ENGINE-$state-flip-read.txt" 2>&1 || true
    if [ "$state" = fix ]; then
        CRITIC_OUT="$O/$ENGINE-fix-critic-shadow-bare.json" npx vitest run --config vitest.browser.config.ts \
            --maxWorkers=1 tests/critic/shadow-bare.browser.test.ts > "$O/$ENGINE-fix-critic-shadow-bare.txt" 2>&1 || true
    fi
done
echo "$(date +%H:%M:%S) done"
