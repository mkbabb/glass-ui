#!/usr/bin/env bash
# chain.sh <a|chromium|webkit|spec-chromium|spec-webkit>: the build seat's round-5 readings, in order. Each heavy step
# runs under its own guarded call (WebKit under --exclusive webkit); a failed, refused or stopped step is logged with
# its exit and the next one runs; nothing is retried. Logs and JSON in readings/build-r5/, each step's start, end and
# exit in readings/build-r5/chain-<which>.log.
#   a              units (the dock suites whole with both critics' files; this round's empty-claim file on each tree;
#                  the merged hover file on rc.3; round 4's resolution, the critic's form and the six-line block, each
#                  written into the merge's file for one run and the resolution put back), vue-tsc, the three pages.
#   chromium       the intent cells and the cure's witnesses on rc3, merge and v1114, light and dark, Reduce Motion
#   webkit         off and on (the probes set reducedMotion on each context).
#   spec-chromium  release-10-1-3.spec.ts whole: the merge with Reduce Motion off, light and dark; then the merge and
#   spec-webkit    11.1.4 with Reduce Motion on as a context option, light and dark, each cell's limit 20 s.
# Trees (tools/build-r5/setup.sh): trees/r5-merge (release/11.2.0 at d515ec44b, git merge --no-commit 7d760cd54, then
# merge/resolve.sh; tree 8d0b0c16), trees/r5-rc3 (d515ec44b), trees/r5-1114 (7d760cd54).
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r5
R=$H/readings/build-r5
T=$H/trees
M=$T/r5-merge
C=$T/r5-rc3
V=$T/r5-1114
G=$HOME/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/r5-pw
export R S PW OUTS
DOCK=tests/components/custom/dock
STATE=src/components/dock/composables/useDockState.ts
WHICH=${1:?usage: chain.sh <a|chromium|webkit|spec-chromium|spec-webkit>}
STEPS=$R/chain-$WHICH.log
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
    return $rc
}
mine=$S/GlassDock.empty-claim.r5.test.ts
r3=$H/tools/critic-r3/GlassDock.critic-r3.test.ts
r4=$H/tools/critic-r4/GlassDock.critic-r4.test.ts
hover=$H/merge/$DOCK/GlassDock.persistent-hover.test.ts
top() { [ -d "$1" ] && [ "$(git -C "$1" rev-parse --show-toplevel 2> /dev/null)" = "$1" ]; }
variant() { # variant <r4|formA|block>: write a variant of the merge's useDockState.ts into the clone
    top "$M" || { echo "not the clone's top: $M"; return 2; }
    git -C "$M" diff --quiet -- "$STATE" || { echo "the clone's file is not the staged resolution"; return 2; }
    case "$1" in
    r4 | formA)
        git -C /Users/mkbabb/Programming/glass-ui show "3f8a5434e:docs/tranches/BL/design/dock-hover/merge/$STATE" > "$M/$STATE"
        [ "$1" = r4 ] || python3 "$H/tools/critic-r4/fix-empty-claim.py" "$M/$STATE"
        ;;
    block)
        python3 - "$M/$STATE" << 'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "        if (seatAct && hoverIntentTimer) clearHoverIntent();\n"
new = """        if (seatAct && hoverIntentTimer) {
            clearTimeout(hoverIntentTimer);
            hoverIntentTimer = null;
        }
"""
assert s.count(old) == 1, "line not found"
open(p, "w").write(s.replace(old, new))
PY
        ;;
    *) echo "no such variant: $1"; return 2 ;;
    esac
    git -C "$M" diff --stat -- "$STATE"
    git -C "$M" diff -- "$STATE"
}
restore() { # put the resolution back and check it against the clone's index
    top "$M" || { echo "not the clone's top: $M"; return 2; }
    cp "$H/merge/$STATE" "$M/$STATE"
    git -C "$M" diff --quiet -- "$STATE" && echo "restored: the working file equals the staged resolution"
}
spec() { # spec <engine> <tree> <label> <port> <scheme> <motion> <timeout ms>
    env TREE="$2" PORT="$4" SCHEME="$5" MOTION="$6" TIMEOUT="$7" OUT="$OUTS/$1-$3-$5-$6" \
        REPORT="$R/r1013-$1-$3-$5-$6.json" node "$PW" test -c "$S/r1013.config.ts" --project "$1" --workers=1
}
echo "[$(date +%H:%M:%S)] chain $WHICH" >> "$STEPS"
case "$WHICH" in
a)
    step unit-dock-merge "$G" --timeout 25 -- "$S/unit.sh" "$M" "$r3,$r4" $DOCK/
    step unit-r5-merge "$G" --light --timeout 10 -- "$S/unit.sh" "$M" "$mine" $DOCK/GlassDock.empty-claim.r5.test.ts
    step unit-r5-rc3 "$G" --light --timeout 10 -- "$S/unit.sh" "$C" "$mine" $DOCK/GlassDock.empty-claim.r5.test.ts
    step unit-r5-1114 "$G" --light --timeout 10 -- "$S/unit.sh" "$V" "$mine" $DOCK/GlassDock.empty-claim.r5.test.ts
    step unit-hover-file-rc3 "$G" --light --timeout 10 -- "$S/unit.sh" "$C" "$hover" $DOCK/GlassDock.persistent-hover.test.ts
    for v in r4 formA; do
        if step "variant-$v" variant "$v"; then
            step "unit-$v" "$G" --light --timeout 10 -- "$S/unit.sh" "$M" "$mine" \
                $DOCK/GlassDock.persistent-hover.test.ts $DOCK/GlassDock.empty-claim.r5.test.ts
        fi
        step "restore-$v" restore
    done
    if step variant-block variant block; then
        step unit-dock-block "$G" --timeout 25 -- "$S/unit.sh" "$M" "$r3,$r4" $DOCK/
    fi
    step restore-block restore
    step vue-tsc-merge "$G" --timeout 25 -- bash -c "set -euo pipefail; cd '$M' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; rc=0; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p || rc=\$?; echo \"exit \$rc\"; done"
    step build-page-merge "$G" --timeout 15 -- "$S/build-witness.sh" "$M" "$T/r5-page-merge"
    step build-page-rc3 "$G" --timeout 15 -- "$S/build-witness.sh" "$C" "$T/r5-page-rc3"
    step build-page-1114 "$G" --timeout 15 -- "$S/build-witness.sh" "$V" "$T/r5-page-1114"
    ;;
chromium | webkit)
    E=$WHICH
    X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
    step "probe-intent-$E" "$G" ${X[@]+"${X[@]}"} --timeout 40 -- node "$S/probe-intent.mjs" "$E" "$R/$E-intent.json" \
        emptyStillPress,emptyPressPad,emptyScroll,stillPress,stillPressSeat,scrollEnd,ef300,fe300 rc3,merge,v1114 all
    step "probe-cure-$E" "$G" ${X[@]+"${X[@]}"} --timeout 40 -- node "$S/probe.mjs" "$E" "$R/$E-cure.json" \
        rest,slow,restSearch,crossEF,crossFE,face rc3,merge,v1114 all
    ;;
spec-chromium | spec-webkit)
    E=${WHICH#spec-}
    X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
    pm=5471; pv=5473; [ "$E" = webkit ] && { pm=5475; pv=5477; }
    for scheme in light dark; do
        step "r1013-$E-merge-$scheme-no-preference" "$G" ${X[@]+"${X[@]}"} --timeout 20 -- bash -c "$(declare -f spec); spec $E '$M' merge $pm $scheme no-preference 60000"
    done
    for scheme in light dark; do
        step "r1013-$E-merge-$scheme-reduce" "$G" ${X[@]+"${X[@]}"} --timeout 25 -- bash -c "$(declare -f spec); spec $E '$M' merge $pm $scheme reduce 20000"
        step "r1013-$E-v1114-$scheme-reduce" "$G" ${X[@]+"${X[@]}"} --timeout 25 -- bash -c "$(declare -f spec); spec $E '$V' v1114 $pv $scheme reduce 20000"
    done
    ;;
*) echo "no such chain: $WHICH" >&2; exit 2 ;;
esac
echo "[$(date +%H:%M:%S)] chain $WHICH done" >> "$STEPS"
