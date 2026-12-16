#!/usr/bin/env bash
# round3.sh <engine> [<step> ...]: round 3's readings on one engine, one browser run after
# another (each script opens one headless browser and closes it in `finally`). Steps, in
# order unless named: r3 (tools/r3.mjs: lit, flip, fast, turn on v11.3.0, round 2's cure,
# round 3's cure and the gate), versus (tools/versus.mjs with the CSS direction: paintdir
# against the stack and the corners tree, raildir, bridgedir, docktap), witness (the 96
# cells on round 3's cure and on the gate), plant (the witness's cover cells on the
# no-cover plant over round 3's cure). Run under the guard (WebKit under
# --exclusive webkit).
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140 || exit 2
E="$1"; shift
STEPS="${*:-r3 versus witness plant}"
for s in $STEPS; do
    echo "== $s $(date '+%H:%M:%S')"
    case $s in
        r3) node tools/r3.mjs --engine "$E" --label r3 --builds base,cure-r2,cure,gate ;;
        versus) node tools/versus.mjs --engine "$E" --label r3 --dirs ltr,rtl,css --pairs cure:stack,cure-r2:stack,gate:shape --rails cure,cure-r2,gate --bridges cure,gate --docks cure,gate ;;
        witness) node tools/witness.mjs --dist trees/dist-cure --engine "$E" --label cure-r3
                 node tools/witness.mjs --dist trees/dist-gate --engine "$E" --label gate-r3 ;;
        plant) node tools/witness.mjs --dist trees/dist-plant-nocover --engine "$E" --label plant-nocover-r3 --cells toolbar,column,moving,capped ;;
    esac
    echo "rc=$? $(date '+%H:%M:%S')"
done
