#!/usr/bin/env bash
# chain-unit.sh: the round-5 critic's unit and type readings, one guarded step at a time, each logged to
# readings/critic-r5/<step>.log with its start, end and exit in chain-unit.log. A refused or stopped step is logged and
# not retried.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
R=$H/readings/critic-r5
S=$H/tools/critic-r5
G=/Users/mkbabb/.claude/guard/guarded
M=$H/trees/critic-r5
C=$H/trees/critic-r5-rc3
V=$H/trees/critic-r5-1114
for t in "$M" "$C" "$V"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not a tree's top: $t" >&2; exit 2; }; done
DOCK=tests/components/custom/dock
r3=$H/tools/critic-r3/GlassDock.critic-r3.test.ts
r4=$H/tools/critic-r4/GlassDock.critic-r4.test.ts
b5=$H/tools/build-r5/GlassDock.empty-claim.r5.test.ts
mine=$S/GlassDock.critic-r5.test.ts
CL=$R/chain-unit.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$CL"
    local rc=0
    "$@" > "$R/$name.log" 2>&1 || rc=$?
    echo "$(date '+%H:%M:%S') end $name exit $rc" >> "$CL"
}
echo "# $(date '+%Y-%m-%d %H:%M:%S') chain-unit.sh" >> "$CL"
step unit-mine-merge "$G" --light --timeout 10 -- "$S/unit.sh" "$M" "$mine" $DOCK/GlassDock.critic-r5.test.ts
step unit-mine-rc3 "$G" --light --timeout 10 -- "$S/unit.sh" "$C" "$mine" $DOCK/GlassDock.critic-r5.test.ts
step unit-mine-1114 "$G" --light --timeout 10 -- "$S/unit.sh" "$V" "$mine" $DOCK/GlassDock.critic-r5.test.ts
step unit-dock-merge "$G" --timeout 25 -- "$S/unit.sh" "$M" "$r3,$r4,$b5,$mine" $DOCK/
step unit-b5-rc3 "$G" --light --timeout 10 -- "$S/unit.sh" "$C" "$b5" $DOCK/GlassDock.empty-claim.r5.test.ts
step unit-b5-1114 "$G" --light --timeout 10 -- "$S/unit.sh" "$V" "$b5" $DOCK/GlassDock.empty-claim.r5.test.ts
step unit-hover-rc3 "$G" --light --timeout 10 -- "$S/unit.sh" "$C" "$M/$DOCK/GlassDock.persistent-hover.test.ts" $DOCK/GlassDock.persistent-hover.test.ts
step vue-tsc-merge "$G" --light --timeout 15 -- bash -c "cd '$M' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== \$p\"; rc=0; npx vue-tsc --noEmit -p \$p || rc=\$?; echo \"exit \$rc\"; done"
step vue-tsc-test-rc3 "$G" --light --timeout 15 -- bash -c "cd '$C' && rc=0; npx vue-tsc --noEmit -p tsconfig.test.json || rc=\$?; echo \"exit \$rc\""
echo "$(date '+%H:%M:%S') chain-unit done" >> "$CL"
