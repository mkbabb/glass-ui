#!/usr/bin/env bash
# webkit-all.sh: every Playwright WebKit reading of the build seat's round 3 in one run, so the machine-wide WebKit lock
# is taken once (chain.sh c and e took it per step, and each step waited for it again). Run it only under
#   guarded --exclusive webkit --timeout 90 -- tools/build-r3/webkit-all.sh
# Steps, in order, each logged to readings/build-r3/<step>.log, with its start, end and exit in chain-w.log; a failed
# step is logged and the next one runs; nothing is retried. (In the one run of 23:07 to 23:25 this function read the
# exit after the date's command substitution, so chain-w.log shows exit 0 for every step; the JSON reports and the
# step logs carry the outcomes. Corrected after the run.)
#   the cure's witnesses and the intent cells (probe.mjs, probe-intent.mjs), then release-10-1-3.spec.ts in each colour
#   and motion combination, whole on the merge and its 11.1.4 cells on rc.3.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r3
R=$H/readings/build-r3
T=$H/trees
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
STEPS=$R/chain-w.log
[ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded --exclusive webkit" >&2; exit 2; }
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc" >> "$STEPS"
}
spec() { # spec <tree name> <port> <label> <scheme> <motion> [grep]
    TREE="$T/$1" PORT="$2" SCHEME="$4" MOTION="$5" OUT="$T/r3-pw/webkit-$3" REPORT="$R/r1013-webkit-$3.json" \
        node "$PW" test -c "$S/r1013.config.ts" --project webkit --workers=1 ${6:+-g "$6"}
}
echo "[$(date +%H:%M:%S)] run $GUARDED_RUN" >> "$STEPS"
step probe-webkit-cure node "$S/probe.mjs" webkit "$R/webkit-cure.json" rest,slow,restSearch,face,crossEF,crossFE,along rc3,merge all
step probe-webkit-intent node "$S/probe-intent.mjs" webkit "$R/webkit-intent.json" scroll,scrollEnd,flick rc3,merge all
for c in "light no-preference" "light reduce" "dark no-preference" "dark reduce"; do
    set -- $c
    L="-$1-$2"
    [ "$L" = "-light-no-preference" ] && L=""
    step "r1013-webkit-merge$L" spec merge-r3 5313 "merge$L" "$1" "$2"
    step "r1013-webkit-rc3-1114$L" spec r3-rc3 5314 "rc3-1114$L" "$1" "$2" 11.1.4
done
echo "[$(date +%H:%M:%S)] chain w done" >> "$STEPS"
