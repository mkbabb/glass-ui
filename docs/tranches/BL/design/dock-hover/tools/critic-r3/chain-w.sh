#!/usr/bin/env bash
# chain-w.sh: chain.sh for WebKit, with the invitation preview read last (read-only, light). chain.sh <chromium|webkit>: the round-3 critic's browser readings in one engine, in order, under one guarded run
# (WebKit: guarded --exclusive webkit). A failed step is logged with its exit and the next runs; nothing is retried.
#   1. probe-intent.mjs: rc.3's intent cells and the critic's cells, on rc3, merge and v1114
#   2. probe.mjs: the cure's witnesses and the round-2 critic's cells, on rc3 and merge
#   3. release-10-1-3.spec.ts whole on the merge (trees/critic-r3), in the four colour and motion combinations
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
C=$H/tools/critic-r3
R=$H/readings/critic-r3
T=$H/trees
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
E=webkit
STEPS=$R/chain-$E.log
[ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }
step() {
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc" >> "$STEPS"
}
spec() { # spec <scheme> <motion> <port>
    TREE="$T/critic-r3" PORT="$3" SCHEME="$1" MOTION="$2" OUT="$T/critic-r3-pw/$E-$1-$2" REPORT="$R/r1013-$E-merge-$1-$2.json" \
        node "$PW" test -c "$H/tools/build-r3/r1013.config.ts" --project "$E" --workers=1
}
echo "[$(date +%H:%M:%S)] run ${GUARDED_RUN} engine $E" >> "$STEPS"
step probe-intent-$E node "$C/probe-intent.mjs" "$E" "$R/$E-intent.json" scroll,scrollEnd,flick,stillPress,ef300,fe300,scrollFaceEnd,emptyScroll,pressMoved rc3,merge,v1114 all
step probe-intent-fix-$E node "$C/probe-intent.mjs" "$E" "$R/$E-intent-fix.json" stillPress,scrollEnd,ef300 fix all
step probe-cure-$E node "$C/probe.mjs" "$E" "$R/$E-cure.json" rest,slow,restSearch,face,crossEF,crossFE,tap,touchHover,vRest,vFace,pressDesk,refold rc3,merge all
port=5341; [ "$E" = webkit ] && port=5345
for c in "light no-preference" "light reduce" "dark no-preference" "dark reduce"; do
    set -- $c
    step "r1013-$E-merge-$1-$2" spec "$1" "$2" "$port"
done
echo "[$(date +%H:%M:%S)] chain $E done" >> "$STEPS"
step invite-slide-webkit node "$H/tools/build-r3/invite-slide.mjs" webkit "$R/invite-slide-webkit.json" light
echo "[$(date +%H:%M:%S)] invite done" >> "$STEPS"
