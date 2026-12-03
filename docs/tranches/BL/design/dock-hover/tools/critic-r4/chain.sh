#!/usr/bin/env bash
# chain.sh <a|chromium|webkit>: the round-4 critic's readings, in order. A failed or refused step is logged with its
# exit and the next one runs; nothing is retried. Logs and JSON in readings/critic-r4/, each step's start, end and exit
# in readings/critic-r4/chain-<a|chromium|webkit>.log.
#   a        each step under its own guarded call: units, vue-tsc, the one-line form of the seat-press block, the
#            three witness pages (merge, rc3, 1114).
#   chromium run it under  guarded --timeout 90 -- tools/critic-r4/chain.sh chromium
#   webkit   run it under  guarded --exclusive webkit --timeout 90 -- tools/critic-r4/chain.sh webkit
#            the intent cells and the cure's witnesses on rc3 and merge (three intent cells on 1114, five on the
#            fix page fix-read.sh builds), then
#            release-10-1-3.spec.ts whole on the merge in each colour and motion combination.
# Trees: trees/critic-r4 (release/11.2.0 at d515ec44b, git merge --no-commit release/11.1.2 at 7d760cd54, then
# merge/resolve.sh; tree 953beac7), trees/critic-r4-rc3 (d515ec44b), trees/critic-r4-1114 (7d760cd54).
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r4
R=$H/readings/critic-r4
T=$H/trees
M=$T/critic-r4
C=$T/critic-r4-rc3
V=$T/critic-r4-1114
G=$HOME/.claude/guard/guarded
DOCK=tests/components/custom/dock
STATE=src/components/dock/composables/useDockState.ts
WHICH=$1
STEPS=$R/chain-$WHICH.log
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
    return $rc
}
mine=$S/GlassDock.critic-r4.test.ts
r3=$H/tools/critic-r3/GlassDock.critic-r3.test.ts
hover=$H/merge/$DOCK/GlassDock.persistent-hover.test.ts
oneline() { # swap the seat-press block for one line in the merged tree, or put the resolved file back
    [ -d "$M" ] && [ "$(git -C "$M" rev-parse --show-toplevel)" = "$M" ] || { echo "not the clone's top: $M"; return 2; }
    if [ "$1" = on ]; then
        python3 - "$M/$STATE" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = """        // A seat's press drops a running wait and keeps the intent's arm: a move onto the
        // face after it is a hover.
        if (seatAct && hoverIntentTimer) {
            clearTimeout(hoverIntentTimer);
            hoverIntentTimer = null;
        }
"""
new = """        if (seatAct && hoverIntentTimer) clearHoverIntent();
"""
assert s.count(old) == 1, "block not found"
open(p, "w").write(s.replace(old, new))
PY
        git -C "$M" diff --stat -- "$STATE"
    else
        cp "$H/merge/$STATE" "$M/$STATE"
        git -C "$M" diff --quiet -- "$STATE" && echo "restored: the working file equals the staged resolution"
    fi
}
echo "[$(date +%H:%M:%S)] chain $1" >> "$STEPS"
case "$1" in
a)
    step unit-dock-merge $G --timeout 25 -- "$S/unit.sh" "$M" - $DOCK/
    step unit-critic-r4-merge $G --light --timeout 10 -- "$S/unit.sh" "$M" "$mine" $DOCK/GlassDock.critic-r4.test.ts
    step unit-critic-r4-rc3 $G --light --timeout 10 -- "$S/unit.sh" "$C" "$mine" $DOCK/GlassDock.critic-r4.test.ts
    step unit-critic-r4-1114 $G --light --timeout 10 -- "$S/unit.sh" "$V" "$mine" $DOCK/GlassDock.critic-r4.test.ts
    step unit-critic-r3-merge $G --light --timeout 10 -- "$S/unit.sh" "$M" "$r3" $DOCK/GlassDock.critic-r3.test.ts
    step unit-hover-file-rc3 $G --light --timeout 10 -- "$S/unit.sh" "$C" "$hover" $DOCK/GlassDock.persistent-hover.test.ts
    step vue-tsc-merge $G --timeout 25 -- bash -c "set -e; cd '$M' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p && echo 'exit 0' || echo \"exit \$?\"; done"
    if step oneline-on oneline on; then
        step unit-dock-oneline $G --timeout 25 -- "$S/unit.sh" "$M" "$mine,$r3" $DOCK/
        step oneline-off oneline off
    fi
    step build-page-merge $G --timeout 15 -- "$S/build-witness.sh" "$M" "$T/critic-r4-page-merge"
    step build-page-rc3 $G --timeout 15 -- "$S/build-witness.sh" "$C" "$T/critic-r4-page-rc3"
    step build-page-1114 $G --timeout 15 -- "$S/build-witness.sh" "$V" "$T/critic-r4-page-1114"
    ;;
chromium | webkit)
    [ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }
    E=$1
    PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
    OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r4-pw
    pm=5421; [ "$E" = webkit ] && pm=5423
    step probe-intent-$E node "$S/probe-intent.mjs" "$E" "$R/$E-intent.json" scroll,scrollEnd,flick,stillPress,ef300,fe300,scrollFaceEnd,emptyScroll,pressMoved,stillFace,stillPressSeat,emptyStillPress rc3,merge all
    step probe-intent-1114-$E node "$S/probe-intent.mjs" "$E" "$R/$E-intent-1114.json" stillPress,stillPressSeat,emptyStillPress v1114 all
    step probe-intent-fix-$E node "$S/probe-intent.mjs" "$E" "$R/$E-intent-fix.json" emptyStillPress,emptyScroll,stillPress,stillPressSeat,scrollEnd fix all
    step probe-cure-$E node "$S/probe.mjs" "$E" "$R/$E-cure.json" rest,slow,restSearch,face,crossEF,crossFE,along,tap,touchHover,pressDesk,vRest,vFace,refold rc3,merge all
    for c in "light no-preference" "light reduce" "dark no-preference" "dark reduce"; do
        set -- $c
        step "r1013-$E-merge-$1-$2" env TREE="$M" PORT=$pm SCHEME="$1" MOTION="$2" OUT="$OUTS/$E-merge-$1-$2" REPORT="$R/r1013-$E-merge-$1-$2.json" \
            node "$PW" test -c "$S/r1013.config.ts" --project "$E" --workers=1
    done
    ;;
esac
echo "[$(date +%H:%M:%S)] chain $WHICH done" >> "$STEPS"
