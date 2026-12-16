#!/usr/bin/env bash
# The critic's round-3 chain: one guarded run at a time. A refusal for low disk waits for the
# flag to clear and runs once more; any other refusal stops the chain.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1/critic/r3
W=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
P=tests/components/dark-mode-toggle/critic-r3.browser.test.ts
H="tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts"
step() {
    echo "== $(date +%H:%M:%S) $*"
    r=$("$C/run.sh" "$@"); echo "$r"
    if echo "$r" | grep -q "REFUSED:"; then
        if [ -e "$HOME/.claude/guard/DISK-LOW" ]; then
            while [ -e "$HOME/.claude/guard/DISK-LOW" ]; do sleep 30; done
            r=$("$C/run.sh" "$@"); echo "$r"
            echo "$r" | grep -q "REFUSED:" && { echo "STOP: refused again"; exit 1; }
        else
            echo "STOP: refused"; exit 1
        fi
    fi
}
step base webkit witness $W
step cure webkit hosts $H $P
step cure chromium witness $W $H
step base chromium witness $W
echo "== $(date +%H:%M:%S) done"
