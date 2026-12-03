#!/usr/bin/env bash
# chain.sh <a|b>: the round-2 critic's (critic-r2c) heavy runs, one guarded call at a time, in order. A refused or
# failed step is logged with its exit and the chain goes on to the next; nothing is retried.
#   a: the witness pages, the unit runs, vue-tsc, the Chromium probes and the Chromium release cells
#   b: the Playwright WebKit probes and release cells (each under guarded --exclusive webkit)
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r2c
R=$H/readings/critic-r2c
T=$H/trees
G=$HOME/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
O101=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-safari/tools/critic-r1/o101.config.ts
STEPS=$R/chain-$1.log
step() { # step <name> <guard args...> -- <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o 'REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
}
case "$1" in
a)
    step build-base $G --timeout 15 -- "$S/build-witness.sh" "$T/r2c-base" "$T/r2c-page-base"
    step build-cure $G --timeout 15 -- "$S/build-witness.sh" "$T/r2c-cure" "$T/r2c-page-cure"
    step unit-dock-base $G --timeout 20 -- "$S/unit.sh" r2c-base dock-base tests/components/custom/dock/
    step unit-dock-cure $G --timeout 20 -- "$S/unit.sh" r2c-cure dock-cure tests/components/custom/dock/
    step unit-dock-1120-cure $G --timeout 20 -- "$S/unit.sh" r2c-1120 dock-1120-cure tests/components/custom/dock/
    step vue-tsc-cure $G --timeout 20 -- bash -c "cd '$T/r2c-cure' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc -p \$p\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p; echo \"exit \$?\"; done"
    step unit-full-cure $G --timeout 45 -- "$S/unit.sh" r2c-cure full-cure
    step unit-full-base $G --timeout 45 -- "$S/unit.sh" r2c-base full-base
    step probe-chromium-core $G --timeout 40 -- node "$S/probe.mjs" chromium "$R/chromium-core.json" rest,slow,restSearch,face,crossEF,crossFE,tap,touchHover base,cure all
    step probe-chromium-extra $G --timeout 40 -- node "$S/probe.mjs" chromium "$R/chromium-extra.json" vRest,vFace,zoomRest,zoomFaceL,tipSearch,pressDesk,openSeat,refold,clickFaceLeave,pairFold base,cure all
    step r1013-chromium-cure $G --timeout 40 -- "$S/r1013.sh" chromium r2c-cure
    step r1013-chromium-base-1114 $G --timeout 20 -- env SUFFIX=-1114 "$S/r1013.sh" chromium r2c-base "11.1.4"
    step o101-chromium-cure $G --timeout 30 -- env TREE="$T/r2c-cure" OUT="$T/r2c-pw/o101-chromium-cure" REPORT="$R/o101-chromium-cure.json" node "$PW" test -c "$O101" --project chromium --workers=1
    ;;
b)
    step probe-webkit-core $G --exclusive webkit --timeout 60 -- node "$S/probe.mjs" webkit "$R/webkit-core.json" rest,slow,restSearch,face,crossEF,crossFE,tap,touchHover base,cure all
    step probe-webkit-extra $G --exclusive webkit --timeout 45 -- node "$S/probe.mjs" webkit "$R/webkit-extra.json" vRest,vFace,zoomRest,zoomFaceL,tipSearch,pressDesk,openSeat,clickFaceLeave,pairFold base,cure two
    step r1013-webkit-cure $G --exclusive webkit --timeout 50 -- "$S/r1013.sh" webkit r2c-cure
    step r1013-webkit-base-1114 $G --exclusive webkit --timeout 20 -- env SUFFIX=-1114 "$S/r1013.sh" webkit r2c-base "11.1.4"
    step o101-webkit-cure $G --exclusive webkit --timeout 30 -- env TREE="$T/r2c-cure" OUT="$T/r2c-pw/o101-webkit-cure" REPORT="$R/o101-webkit-cure.json" node "$PW" test -c "$O101" --project webkit --workers=1
    ;;
esac
echo "[$(date +%H:%M:%S)] chain $1 done" >> "$STEPS"
