#!/usr/bin/env bash
# v1121-runs.sh: the browser readings on the cure over v11.2.1, one guarded run at a time.
#   Chromium: the marks cells (the sheet, the fold's cells, G-SCROLL, G-STALL) on
#   marks-v1121-cure; the depth gates on demo-v1121-cure (eight cover and rate cells, the
#   still, name, restraint and leak cells, G-COST) and the stack's (demo-v1121-stack).
#   WebKit, in one `--exclusive webkit` hold (tools/v1121-webkit.sh): the draw's cascade
#   witness, the depth gates, the marks cells and the substrate change probe.
# Each run's exit lands in readings/r2/v1121/runs.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/r2/v1121
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/runs.txt"; }
for b in marks-v1121-cure demo-v1121-cure demo-v1121-stack l3b-v1121-stack l3b-v1121-cure; do
  [ -d "$D/tools/out/$b" ] || { log "no build $b"; exit 1; }
done
M=$O/marks; R=$D/tools/marks/run.sh; FOLD="sel,fold,comp,clipped,late,far,skip,misc"
mkdir -p "$M/cure" "$O/depth"
log "chromium start"
"$G" --timeout 40 -- bash "$R" marks-v1121-cure a chromium "$M/cure" probe.mjs > "$M/log-chromium-probe.txt" 2>&1; log "marks chromium probe exit $?"
"$G" --timeout 30 -- bash "$R" marks-v1121-cure a chromium "$M/cure" fold-probe.mjs "$FOLD" final > "$M/log-chromium-fold.txt" 2>&1; log "marks chromium fold exit $?"
"$G" --timeout 20 -- bash "$R" marks-v1121-cure a chromium "$M/cure" scroll.mjs > "$M/log-chromium-scroll.txt" 2>&1; log "marks chromium scroll exit $?"
"$G" --timeout 30 --cpu-cores 0 -- bash "$R" marks-v1121-cure a chromium "$M/cure" stall.mjs > "$M/log-chromium-stall.txt" 2>&1; log "marks chromium stall exit $?"
P=$D/tools/depth/gates.mjs; Q=$O/depth
MAIN="390x844,390x844:dark,1440x900,1440x900:dark"
WIDE="360x800,768x1024,1024x768,1920x1080"
CURE=$D/tools/out/demo-v1121-cure; STACK=$D/tools/out/demo-v1121-stack
cd "$D/tools/depth" || exit 1
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$Q/chromium-cure.json" cover,scroll,still,name,restraint,leak "$MAIN" > "$Q/log-chromium-cure.txt" 2>&1; log "depth chromium cure exit $?"
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$Q/chromium-cure-wide.json" cover,scroll "$WIDE" > "$Q/log-chromium-cure-wide.txt" 2>&1; log "depth chromium cure wide exit $?"
"$G" --timeout 30 --cpu-cores 0 -- node "$P" chromium "$CURE" "$Q/chromium-cure-cost.json" cost "390x844,1440x900" > "$Q/log-chromium-cure-cost.txt" 2>&1; log "depth chromium cure cost exit $?"
"$G" --timeout 10 -- node "$P" chromium "$STACK" "$Q/chromium-stack.json" restraint,name,leak "390x844,1440x900" > "$Q/log-chromium-stack.txt" 2>&1; log "depth chromium stack exit $?"
log "chromium done; webkit hold requested"
"$G" --timeout 60 --exclusive webkit -- bash "$D/tools/v1121-webkit.sh" > "$O/log-webkit-hold.txt" 2>&1; log "webkit hold exit $?"
log done
