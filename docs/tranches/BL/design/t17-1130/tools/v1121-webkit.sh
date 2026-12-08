#!/usr/bin/env bash
# v1121-webkit.sh: every Playwright WebKit step of the round, back to back inside one
# `guarded --exclusive webkit` hold (the lock is contended; it is taken once). One browser
# per step, each closed by its probe. Run by tools/v1121-runs.sh as:
#   guarded --timeout 60 --exclusive webkit -- bash tools/v1121-webkit.sh
# Each step's exit lands in readings/r2/v1121/runs.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
O=$D/readings/r2/v1121
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/runs.txt"; }
[ -d "$T/.git" ] || { log "webkit: no tree"; exit 1; }
log "webkit hold taken"
# 1. The draw's cascade witness: the cure's two sheets, then round 2's (red).
M=$O/marks
git -C "$T" checkout -q -f cure
(cd "$T" && GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts tests/components/text-mark/text-mark-draw.browser.test.ts) > "$M/witness-draw-webkit-cure.txt" 2>&1; log "draw witness webkit cure exit $?"
git -C "$T" checkout -q r2a/row-B16-textmark -- src/styles/typography/utilities.css src/components/text-mark/text-mark.css
(cd "$T" && GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts tests/components/text-mark/text-mark-draw.browser.test.ts) > "$M/witness-draw-webkit-round2.txt" 2>&1; log "draw witness webkit round2 exit $?"
git -C "$T" checkout -q -f cure
# 2. The substrate change probe, the stack (red) and the cure.
L=$O/l3; mkdir -p "$L"
bash "$D/tools/l3/run.sh" l3c-v1121-stack webkit "$L/webkit-stack.json" > "$L/log-webkit-stack.txt" 2>&1; log "l3 webkit stack exit $?"
bash "$D/tools/l3/run.sh" l3c-v1121-cure webkit "$L/webkit-cure.json" > "$L/log-webkit-cure.txt" 2>&1; log "l3 webkit cure exit $?"
# 3. The depth gates.
P=$D/tools/depth/gates.mjs; Q=$O/depth
MAIN="390x844,390x844:dark,1440x900,1440x900:dark"
WIDE="360x800,768x1024,1024x768,1920x1080"
CURE=$D/tools/out/demo-v1121-cure
cd "$D/tools/depth" || exit 1
node "$P" webkit "$CURE" "$Q/webkit-cure.json" cover,scroll,still,name,restraint,cost,leak "$MAIN" > "$Q/log-webkit-cure.txt" 2>&1; log "depth webkit cure exit $?"
node "$P" webkit "$CURE" "$Q/webkit-cure-wide.json" cover,scroll "$WIDE" > "$Q/log-webkit-cure-wide.txt" 2>&1; log "depth webkit cure wide exit $?"
# 4. The marks cells.
R=$D/tools/marks/run.sh; FOLD="sel,fold,comp,clipped,late,far,skip,misc"
bash "$R" marks-v1121-cure a webkit "$M/cure" probe.mjs > "$M/log-webkit-probe.txt" 2>&1; log "marks webkit probe exit $?"
bash "$R" marks-v1121-cure a webkit "$M/cure" fold-probe.mjs "$FOLD" final > "$M/log-webkit-fold.txt" 2>&1; log "marks webkit fold exit $?"
log "webkit hold done"
