#!/bin/bash
# batch3.sh <chromium|webkit>: the rings lane's per-row cells (r1probe: the glass Dialog's words, the
# disabled Switch and Checkbox, each Chip's paint and words, the Badge and the inks, the Slider's
# marks, a pointer pick's ring, the tab pill), light and dark at 1440 and 390, and in Chromium the
# forced-colours cells (a disabled Button, the Slider's ring). Each step under this seat's lock;
# WebKit only inside guarded --exclusive webkit. Timeline in readings/runs.txt.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3
T=$R/tools
LK=$T/seatlock.py
E=${1:?engine}
cd "$T" || exit 1
log() { echo "$(date +%T) $E $*" >> "$R/readings/runs.txt"; }
step() { local n=$1; shift; log "$n start"; python3 "$LK" "$@" > "$R/readings/$n.log" 2>&1; log "$n rc=$?"; }
log "batch3 start"
for sc in light dark; do
  for w in 1440 390; do
    step rings/r1cells-$E-$sc-$w env VW=$w node rings/r1probe.mjs $E $R/readings/rings/r1cells-$E-$sc-$w.json base,head dialog,states,chips,inks,marks,pick,tabpill $sc
  done
  [ "$E" = chromium ] && step rings/r1cells-forced-$E-$sc env VW=1440 node rings/r1probe.mjs $E $R/readings/rings/r1cells-forced-$E-$sc.json base,head disabled,slidefc $sc 1
done
log "batch3 end"
