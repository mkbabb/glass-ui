#!/usr/bin/env bash
# queue.sh: the marks gates on the cure (TextMark, cand a) and the base (HandMark on 11.2.1,
# the control), one guarded run each, WebKit first under the machine-wide WebKit lock.
# Each run's exit lands in readings/r2/marks/queue.txt.
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/r2/marks
G=~/.claude/guard/guarded
R=$D/tools/marks/run.sh
mkdir -p "$O"
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/queue.txt"; }
FOLD="sel,fold,comp,clipped,late,far,skip,misc"
"$G" --timeout 40 --exclusive webkit -- bash "$R" marks-cure a webkit "$O/cure" probe.mjs > "$O/log-webkit-cure.txt" 2>&1; log "webkit probe cure exit $?"
"$G" --timeout 30 --exclusive webkit -- bash "$R" marks-cure a webkit "$O/cure" fold-probe.mjs "$FOLD" final > "$O/log-webkit-fold.txt" 2>&1; log "webkit fold cure exit $?"
"$G" --timeout 40 --exclusive webkit -- bash "$R" marks-stack ctl webkit "$O/base" probe.mjs > "$O/log-webkit-base.txt" 2>&1; log "webkit probe base exit $?"
"$G" --timeout 40 -- bash "$R" marks-cure a chromium "$O/cure" probe.mjs > "$O/log-chromium-cure.txt" 2>&1; log "chromium probe cure exit $?"
"$G" --timeout 30 -- bash "$R" marks-cure a chromium "$O/cure" fold-probe.mjs "$FOLD" final > "$O/log-chromium-fold.txt" 2>&1; log "chromium fold cure exit $?"
"$G" --timeout 40 -- bash "$R" marks-stack ctl chromium "$O/base" probe.mjs > "$O/log-chromium-base.txt" 2>&1; log "chromium probe base exit $?"
"$G" --timeout 20 -- bash "$R" marks-cure a chromium "$O/cure" scroll.mjs > "$O/log-chromium-scroll-cure.txt" 2>&1; log "chromium scroll cure exit $?"
"$G" --timeout 20 -- bash "$R" marks-stack ctl chromium "$O/base" scroll.mjs > "$O/log-chromium-scroll-base.txt" 2>&1; log "chromium scroll base exit $?"
"$G" --timeout 30 --cpu-cores 0 -- bash "$R" marks-cure a chromium "$O/cure" stall.mjs > "$O/log-chromium-stall-cure.txt" 2>&1; log "chromium stall cure exit $?"
"$G" --timeout 30 --cpu-cores 0 -- bash "$R" marks-stack ctl chromium "$O/base" stall.mjs > "$O/log-chromium-stall-base.txt" 2>&1; log "chromium stall base exit $?"
log done
