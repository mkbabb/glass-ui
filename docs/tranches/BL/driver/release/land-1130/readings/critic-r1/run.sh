#!/usr/bin/env bash
# The critic's round-1 witnesses on its own tree: head, head with the Sheet carrier fix reversed
# (b1-row), and v11.2.2's src (base). run.sh <chromium|webkit> <states...>
set -euo pipefail
ENGINE="$1"; shift
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130/trees/critic-r1
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130/readings
O="$R/critic-r1"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
export GLASS_BROWSER="$ENGINE"
cd "$T"
restore() {
    git -C "$T" checkout -q HEAD -- src
    git -C "$T" clean -fdq -- src
    git -C "$T" diff --quiet HEAD -- src
    git -C "$T" diff --cached --quiet HEAD -- src
}
for state in "$@"; do
    case "$state" in
        head) ;;
        b1-row) git -C "$T" apply -R "$R/b1/fix-src.patch" ;;
        base) git -C "$T" diff --name-only --diff-filter=A base HEAD -- src | while read -r f; do rm "$T/$f"; done
              git -C "$T" checkout -q base -- src
              git -C "$T" diff --quiet base -- src ;;
    esac
    echo "$(date +%H:%M:%S) $ENGINE $state"
    if [ "$state" != "b1-row" ]; then
        CRITIC_OUT="$O/shadow-bare-$ENGINE-$state.json" npx vitest run --config vitest.browser.config.ts --maxWorkers=1 tests/critic/shadow-bare.browser.test.ts >"$O/shadow-bare-$ENGINE-$state.txt" 2>&1 || true
    fi
    CRITIC_OUT="$O/flip-contrast-$ENGINE-$state.json" npx vitest run --config vitest.browser.config.ts --maxWorkers=1 tests/critic/flip-contrast.browser.test.ts >"$O/flip-contrast-$ENGINE-$state.txt" 2>&1 || true
    restore
done
echo "$(date +%H:%M:%S) done"
