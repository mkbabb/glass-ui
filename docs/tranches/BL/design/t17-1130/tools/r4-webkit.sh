#!/usr/bin/env bash
# r4-webkit.sh: r3.sh's four Playwright WebKit steps run back to back inside one
# `guarded --exclusive webkit` hold, so the contended lock is taken once (about
# eight minutes of runs) instead of four times. One browser per step, each closed
# by its probe. Each step's exit lands in readings/r2/r3.txt.
# Run as: guarded --timeout 30 --exclusive webkit -- bash tools/r4-webkit.sh
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/r2
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/r3.txt"; }
CURE=$D/tools/out/demo-cure-r3
[ -d "$CURE" ] || { log "r4: no $CURE"; exit 1; }
[ -d "$D/tools/out/marks-cure3" ] || { log "r4: no marks-cure3"; exit 1; }
P=$D/tools/depth/gates.mjs; Q=$O/depth
M=$O/marks; R=$D/tools/marks/run.sh; FOLD="sel,fold,comp,clipped,late,far,skip,misc"
MAIN="390x844,390x844:dark,1440x900,1440x900:dark"
WIDE="360x800,768x1024,1024x768,1920x1080"
log "r4 webkit hold taken"
cd "$D/tools/depth" || exit 1
node "$P" webkit "$CURE" "$Q/webkit-cure.json" cover,scroll,still,name,restraint,cost,leak "$MAIN" > "$Q/log-webkit-cure.txt" 2>&1; log "depth webkit cure exit $?"
bash "$R" marks-cure3 a webkit "$M/cure3" probe.mjs > "$M/log-webkit-cure3.txt" 2>&1; log "marks webkit probe cure3 exit $?"
node "$P" webkit "$CURE" "$Q/webkit-cure-wide.json" cover,scroll "$WIDE" > "$Q/log-webkit-cure-wide.txt" 2>&1; log "depth webkit cure wide exit $?"
bash "$R" marks-cure3 a webkit "$M/cure3" fold-probe.mjs "$FOLD" final > "$M/log-webkit-fold3.txt" 2>&1; log "marks webkit fold cure3 exit $?"
log "r4 done"
