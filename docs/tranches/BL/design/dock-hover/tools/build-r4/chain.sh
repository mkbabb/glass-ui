#!/usr/bin/env bash
# chain.sh <a|chromium|webkit>: the build seat's round-4 readings, in order. A failed or refused step is logged with its
# exit and the next one runs; nothing is retried. Logs and JSON in readings/build-r4/, each step's start, end and exit
# in readings/build-r4/chain-<a|chromium|webkit>.log.
#   a        each step under its own guarded call: the dock's unit suites whole on the merge; the merged hover file on
#            rc.3; the round-3 critic's file, round 3's open-hold file and this round's press-line file on the merge
#            (each copied into the tree's dock tests, run, and removed); vue-tsc on the merge; the two witness pages.
#   chromium run it under  guarded --timeout 90 -- tools/build-r4/chain.sh chromium
#   webkit   run it under  guarded --exclusive webkit --timeout 90 -- tools/build-r4/chain.sh webkit
#            the intent cells (probe-intent.mjs) on rc3 and merge, stillPress on 11.1.4 (the round-3 critic's page);
#            the cure's witnesses (probe.mjs) on rc3 and merge; release-10-1-3.spec.ts whole on the merge and its
#            11.1.4 cells on rc.3, in each colour and motion combination.
# unit.sh runs each unit step. Trees: trees/merge-r3 (release/11.2.0 at d515ec44b with release/11.1.2 at dc0b47007 merged by merge/resolve.sh, not
# committed) and trees/r3-rc3 (release/11.2.0 at d515ec44b with only the merge's spec and hover file copied in).
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r4
R=$H/readings/build-r4
T=$H/trees
M=$T/merge-r3
C=$T/r3-rc3
G=$HOME/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/r4-pw
DOCK=tests/components/custom/dock
E=$1
STEPS=$R/chain-$E.log
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
}
spec() { # spec <tree> <port> <label> <scheme> <motion> [grep]
    TREE="$1" PORT="$2" SCHEME="$4" MOTION="$5" OUT="$OUTS/$E-$3" REPORT="$R/r1013-$E-$3.json" \
        node "$PW" test -c "$S/r1013.config.ts" --project "$E" --workers=1 ${6:+-g "$6"}
}
echo "[$(date +%H:%M:%S)] chain $E${GUARDED_RUN:+ under run $GUARDED_RUN}" >> "$STEPS"
case "$E" in
a)
    step unit-dock-merge $G --timeout 20 -- "$S/unit.sh" "$M" - $DOCK/
    step unit-hover-file-rc3 $G --light --timeout 10 -- "$S/unit.sh" "$C" - $DOCK/GlassDock.persistent-hover.test.ts
    step unit-critic-r3-merge $G --light --timeout 10 -- "$S/unit.sh" "$M" "$H/tools/critic-r3/GlassDock.critic-r3.test.ts" $DOCK/GlassDock.critic-r3.test.ts
    step unit-open-hold-merge $G --light --timeout 10 -- "$S/unit.sh" "$M" "$H/tools/build-r3/GlassDock.open-hold.r3.test.ts" $DOCK/GlassDock.open-hold.r3.test.ts
    step unit-press-line-merge $G --light --timeout 10 -- "$S/unit.sh" "$M" "$S/GlassDock.press-line.r4.test.ts" $DOCK/GlassDock.press-line.r4.test.ts
    step vue-tsc-merge $G --timeout 25 -- bash -c "set -e; cd '$M' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p && echo 'exit 0' || echo \"exit \$?\"; done"
    step build-page-rc3 $G --timeout 15 -- "$S/build-witness.sh" "$C" "$T/r4-page-rc3"
    step build-page-merge $G --timeout 15 -- "$S/build-witness.sh" "$M" "$T/r4-page-merge"
    ;;
chromium | webkit)
    [ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }
    pm=5411; pc=5412; [ "$E" = webkit ] && { pm=5413; pc=5414; }
    step probe-intent-$E node "$S/probe-intent.mjs" "$E" "$R/$E-intent.json" scroll,scrollEnd,flick,stillPress,ef300,fe300,scrollFaceEnd,emptyScroll,pressMoved rc3,merge all
    step probe-intent-1114-$E node "$S/probe-intent.mjs" "$E" "$R/$E-intent-1114.json" stillPress v1114 all
    step probe-cure-$E node "$S/probe.mjs" "$E" "$R/$E-cure.json" rest,slow,restSearch,face,crossEF,crossFE,along rc3,merge all
    for c in "light no-preference" "light reduce" "dark no-preference" "dark reduce"; do
        set -- $c
        step "r1013-$E-merge-$1-$2" spec "$M" $pm "merge-$1-$2" "$1" "$2"
        step "r1013-$E-rc3-1114-$1-$2" spec "$C" $pc "rc3-1114-$1-$2" "$1" "$2" 11.1.4
    done
    ;;
esac
echo "[$(date +%H:%M:%S)] chain $E done" >> "$STEPS"
