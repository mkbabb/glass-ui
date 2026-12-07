#!/bin/bash
# batch2.sh <chromium|webkit> [step...]: batch.sh with the item-70 browser tests as the step btests. The landing's browser witnesses in one engine, one probe at a
# time, each under this seat's lock (so no two of this seat's heavy runs overlap). Run WebKit only as
#   ~/.claude/guard/guarded --exclusive webkit --timeout 90 -- bash tools/batch.sh webkit
# and Chromium as
#   ~/.claude/guard/guarded --timeout 90 -- bash tools/batch.sh chromium
# Pages are the scratch tree's builds (tools/build-pages.sh). Each probe opens one browser, a new
# context per cell, and closes both in a finally. Timeline in readings/runs.txt.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3
T=$R/tools
LK=$T/seatlock.py
E=${1:?engine}; shift
STEPS="${*:-race rings chip sci70 btests}"
cd "$T" || exit 1
log() { echo "$(date +%T) $E $*" >> "$R/readings/runs.txt"; }
step() { # name, command...
  local n=$1; shift
  log "$n start"
  python3 "$LK" "$@" > "$R/readings/$n.log" 2>&1
  log "$n rc=$?"
}
log "batch start ($STEPS)"
for s in $STEPS; do
  case $s in
  race)
    step race/hold-$E node race/holdpress.mjs $E $R/readings/race/hold-$E.json
    step race/long-$E node race/longpress.mjs $E $R/readings/race/long-$E.json
    ;;
  rings)
    for w in 1440 390; do
      step rings/r5-reduced-$E-$w env VW=$w node rings/r5probe.mjs $E $R/readings/rings/r5-reduced-$E-$w.json light,dark 1 tw,twc,ring
    done
    step rings/r5-motion-$E-1440 env VW=1440 node rings/r5probe.mjs $E $R/readings/rings/r5-motion-$E-1440.json light,dark 0 tw,twc
    [ "$E" = chromium ] && step rings/r5-forced-$E env VW=1440 node rings/r5probe.mjs $E $R/readings/rings/r5-forced-$E.json light,dark 0 fc
    for w in 1440 390; do
      step rings/r4-$E-$w env VW=$w node rings/r4probe.mjs $E $R/readings/rings/r4-$E-$w.json light,dark 0 $([ "$E" = chromium ] && echo q,qc,ha || echo q,ha)
    done
    for sc in light dark; do
      for w in 1440 390; do
        step rings/r1rings-$E-$sc-$w env VW=$w node rings/r1probe.mjs $E $R/readings/rings/r1rings-$E-$sc-$w.json base,head rings $sc
      done
      [ "$E" = chromium ] && step rings/r1rings-forced-$E-$sc env VW=1440 node rings/r1probe.mjs $E $R/readings/rings/r1rings-forced-$E-$sc.json base,head rings $sc 1
    done
    step rings/r2-$E-motion env VW=1440 node rings/r2probe.mjs $E $R/readings/rings/r2-$E-motion.json light,dark 0 0 base,head
    step rings/r2-$E-reduced env VW=1440 node rings/r2probe.mjs $E $R/readings/rings/r2-$E-reduced.json light,dark 1 0 base,head
    ;;
  chip)
    step chip/profile-$E node chip/probe.mjs $E $R/readings/chip/profile-$E.json profile base,head light,dark 1440,390
    step chip/words-$E node chip/probe.mjs $E $R/readings/chip/words-$E.json words,hwords,step,rim base,head light,dark 1440,390
    step chip/motion-$E node chip/probe.mjs $E $R/readings/chip/motion-$E.json fade,ring base,head light,dark 390
    step chip/edge-$E node chip/edge3.mjs $E $R/readings/chip/edge-$E.json chiprow,head dark,light 390,1440
    step chip/edge-house-$E env MOUNT=house node chip/edge3.mjs $E $R/readings/chip/edge-house-$E.json chiprow,head dark 390,1440
    step chip/hfade-$E node chip/hfade.mjs $E $R/readings/chip/hfade-$E.json base,head
    [ "$E" = chromium ] && step chip/forced-$E node chip/probe.mjs $E $R/readings/chip/forced-$E.json forced base,head light,dark 390
    ;;
  sci70)
    for w in 1440 390; do
      step sci70/main-$E-$w env VW=$w node sci70/probe.mjs $E $R/readings/sci70/main-$E-$w.json base,head dock,escape
    done
    step sci70/touch-$E node sci70/probe.mjs $E $R/readings/sci70/touch-$E.json base,head slider,tabs
    step sci70/escape2-$E node sci70/probe.mjs $E $R/readings/sci70/escape2-$E.json base,escrow,head escape2
    ;;
  ringkey)
    for w in 1440 390; do
      step rings/r5-ringkey-reduced-$E-$w env VW=$w node rings/r5probe.mjs $E $R/readings/rings/r5-ringkey-reduced-$E-$w.json light,dark 1 ring
    done
    step rings/r5-ringkey-motion-$E-1440 env VW=1440 node rings/r5probe.mjs $E $R/readings/rings/r5-ringkey-motion-$E-1440.json light,dark 0 ring
    ;;
  rings390)
    for sc in light dark; do
      step rings/r1rings-$E-$sc-390 env VW=390 node rings/r1probe.mjs $E $R/readings/rings/r1rings-$E-$sc-390.json base,head rings $sc
    done
    ;;
  ha390)
    step rings/r4-ha-$E-390 env VW=390 node rings/r4probe.mjs $E $R/readings/rings/r4-ha-$E-390.json light,dark 0 ha
    ;;
  btests)
    step sci70/btests-head-$E bash btests.sh $E head
    step sci70/btests-base-$E bash btests.sh $E base
    ;;
  esac
done
log "batch end"
