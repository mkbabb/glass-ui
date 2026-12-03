#!/usr/bin/env bash
# rest.sh: the rest of round 5's browser readings, in order, once `chain.sh chromium` is done: the 10.1.3 spec in
# Chromium, the WebKit probes, the spec in WebKit, then emptyPressPad and emptyStillPress on the round-4 critic's page
# of its form (fixR4, trees/critic-r4-page-fix, read only) in each engine. Each heavy step is its own guarded call
# (chain.sh's, or the two below); nothing is retried. Steps in readings/build-r5/chain-fix.log.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r5
R=$H/readings/build-r5
G=$HOME/.claude/guard/guarded
until grep -q 'chain chromium done' "$R/chain-chromium.log" 2> /dev/null; do sleep 5; done
"$S/chain.sh" spec-chromium
"$S/chain.sh" webkit
"$S/chain.sh" spec-webkit
STEPS=$R/chain-fix.log
step() { local name=$1; shift; echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"; "$@" > "$R/$name.log" 2>&1; local rc=$?; echo "[$(date +%H:%M:%S)] end $name exit $rc" >> "$STEPS"; }
step probe-fixR4-chromium "$G" --timeout 15 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intent-fixR4.json" emptyPressPad,emptyStillPress fixR4 all
step probe-fixR4-webkit "$G" --exclusive webkit --timeout 15 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intent-fixR4.json" emptyPressPad,emptyStillPress fixR4 all
echo "[$(date +%H:%M:%S)] rest done" >> "$STEPS"
