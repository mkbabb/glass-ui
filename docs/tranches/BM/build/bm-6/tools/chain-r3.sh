#!/usr/bin/env bash
# Round 3's runs, one at a time on the lane's tree: the cure's whole batch and the base's two
# changed witnesses in Chromium, the two planted faults, then the same in WebKit. Each run goes
# through witness.sh (the guard; WebKit under its lock).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6
T=$L/trees/base
[ -d "$T/.git" ] || { echo "no tree"; exit 2; }
P=tests/components/presentations
ALL=($P/exits.browser.test.ts $P/grow-seed.browser.test.ts $P/dialog-leave.browser.test.ts $P/veil.browser.test.ts
     $P/chrome-in-panel.browser.test.ts $P/presence.browser.test.ts
     tests/components/_shared/shadow-root.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts
     tests/components/_shared/trigger-press.browser.test.ts)
CHANGED=($P/veil.browser.test.ts $P/chrome-in-panel.browser.test.ts)
stamp() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/r3/chain.log"; }
mkdir -p "$L/readings/r3"
plant() {  # name file
    python3 "$L/tools/plant.py" "$1" on
    trap 'python3 "$L/tools/plant.py" '"$1"' off' EXIT
    stamp "plant $1 start"; bash "$L/tools/witness.sh" "plant-$1" chromium "$2" >> "$L/readings/r3/chain.log" 2>&1 || true
    python3 "$L/tools/plant.py" "$1" off; trap - EXIT; stamp "plant $1 end"
}
for eng in ${ENGINES:-chromium webkit}; do
    stamp "cure $eng start"; bash "$L/tools/witness.sh" cure "$eng" "${ALL[@]}" >> "$L/readings/r3/chain.log" 2>&1 || true; stamp "cure $eng end"
    stamp "base $eng start"; bash "$L/tools/witness.sh" base "$eng" "${CHANGED[@]}" >> "$L/readings/r3/chain.log" 2>&1 || true; stamp "base $eng end"
    if [ "$eng" = chromium ]; then
        plant veil-order $P/veil.browser.test.ts
        plant column-all $P/chrome-in-panel.browser.test.ts
    fi
done
git -C "$T" diff --quiet -- src && echo "tree has no src change?!" >> "$L/readings/r3/chain.log" || true
stamp "chain done"
