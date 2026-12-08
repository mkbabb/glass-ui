#!/usr/bin/env bash
# queue.sh: W-B.19's browser gates on the built demo, one guarded run each, in order.
#   cure  tools/out/demo-cure-r2 (the round-2 cure), every part, both engines
#   r1    tools/out/demo-cure2 (round 1's cure), the sheet outside a scene only (the red)
#   base  tools/out/demo-stack (11.2.1), the restraint and name parts (no scene: the red)
# Each run's exit lands in readings/r2/depth/queue.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/r2/depth
G=~/.claude/guard/guarded
P=$D/tools/depth/gates.mjs
CURE=$D/tools/out/demo-cure-r2
mkdir -p "$O"
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/queue.txt"; }
MAIN="390x844,390x844:dark,1440x900,1440x900:dark"
WIDE="360x800,768x1024,1024x768,1920x1080"
cd "$D/tools/depth"
"$G" --timeout 30 --exclusive webkit -- node "$P" webkit "$CURE" "$O/webkit-cure.json" cover,scroll,still,name,restraint,cost,leak "$MAIN" > "$O/log-webkit-cure.txt" 2>&1; log "webkit cure exit $?"
"$G" --timeout 30 --exclusive webkit -- node "$P" webkit "$CURE" "$O/webkit-cure-wide.json" cover,scroll "$WIDE" > "$O/log-webkit-cure-wide.txt" 2>&1; log "webkit cure wide exit $?"
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$O/chromium-cure.json" cover,scroll,still,name,restraint,leak "$MAIN" > "$O/log-chromium-cure.txt" 2>&1; log "chromium cure exit $?"
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$O/chromium-cure-wide.json" cover,scroll "$WIDE" > "$O/log-chromium-cure-wide.txt" 2>&1; log "chromium cure wide exit $?"
"$G" --timeout 30 --cpu-cores 0 -- node "$P" chromium "$CURE" "$O/chromium-cure-cost.json" cost "390x844,1440x900" > "$O/log-chromium-cure-cost.txt" 2>&1; log "chromium cure cost exit $?"
"$G" --timeout 10 -- node "$P" chromium "$D/tools/out/demo-cure2" "$O/chromium-r1-leak.json" leak "1440x900" > "$O/log-chromium-r1-leak.txt" 2>&1; log "chromium r1 leak exit $?"
"$G" --timeout 10 -- node "$P" chromium "$D/tools/out/demo-stack" "$O/chromium-base.json" restraint,name,leak "390x844,1440x900" > "$O/log-chromium-base.txt" 2>&1; log "chromium base exit $?"
log done
