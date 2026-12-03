#!/usr/bin/env bash
# reread-953.sh: the merge against release/11.1.2 at 7d760cd54 (11.1.4 with the overlay's leave fix), read again in
# trees/merge-r3 once the browser chains are done. The clone's merge is aborted and run again with git -C on the
# clone's own path (checked first), merge/resolve.sh stages it (it should print 953beac7, "MERGE.md's"), then each
# reading runs under its own guarded call: the dock's unit suites whole, the leave fix's four test files, vue-tsc.
# Each step's start, end and exit go to readings/build-r4/chain-b.log; nothing is retried. Never commits.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r4
R=$H/readings/build-r4
M=$H/trees/merge-r3
G=$HOME/.claude/guard/guarded
STEPS=$R/chain-b.log
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
    return $rc
}
remerge() { # each git call is behind the check of the clone's top; errexit does not hold inside `step ... ||`
    [ -d "$M" ] || { echo "no such directory: $M"; return 2; }
    [ "$(git -C "$M" rev-parse --show-toplevel 2> /dev/null)" = "$M" ] || { echo "not the clone's top: $M"; return 2; }
    echo "release/11.1.2 in the clone: $(git -C "$M" rev-parse origin/release/11.1.2)"
    git -C "$M" merge --abort || return 3
    git -C "$M" merge --no-commit --no-ff origin/release/11.1.2
    echo "unmerged: $(git -C "$M" diff --name-only --diff-filter=U | tr '\n' ' ')"
    "$H/merge/resolve.sh" "$M"
}
echo "[$(date +%H:%M:%S)] chain b" >> "$STEPS"
step remerge-953 remerge || { echo "[$(date +%H:%M:%S)] chain b stopped: the merge did not stage" >> "$STEPS"; exit 1; }
step unit-dock-953 "$G" --timeout 20 -- "$S/unit.sh" "$M" - tests/components/custom/dock/
step unit-leave-953 "$G" --light --timeout 10 -- "$S/unit.sh" "$M" - tests/components/_shared/held-leave.test.ts \
    tests/components/_shared/leaving-popper.test.ts tests/components/popover.contract.test.ts \
    tests/components/sheet/sheet-root.test.ts
step vue-tsc-953 "$G" --timeout 25 -- bash -c "set -e; cd '$M' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p && echo 'exit 0' || echo \"exit \$?\"; done"
echo "[$(date +%H:%M:%S)] chain b done" >> "$STEPS"
