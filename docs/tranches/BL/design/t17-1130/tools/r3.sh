#!/usr/bin/env bash
# r3.sh: the round-2 cure's checks, one guarded run at a time, Chromium before WebKit:
#   the library build, the demo build, the full vitest suite and the typecheck on `cure`;
#   the demo moved to tools/out/demo-cure-r3 and its eager graph read against the stack;
#   the marks harness rebuilt (marks-cure3) and its cure probes rerun;
#   the depth gates on demo-cure-r3, with the base and round-1 reds.
# Each run's exit lands in readings/r2/r3.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
O=$D/readings/r2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/r3.txt"; }
CURE=$D/tools/out/demo-cure-r3
[ -e "$CURE" ] && { echo "exists: $CURE"; exit 1; }
[ -e "$T/dist-demo" ] && { echo "a dist-demo is in the tree"; exit 1; }
git -C "$T" checkout -q -f cure
log "cure $(git -C "$T" rev-parse --short HEAD)"
cd "$T" || exit 1
"$G" --timeout 20 -- npx vite build > "$O/final-lib-build.txt" 2>&1; log "lib build exit $?"
"$G" --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts > "$O/final-demo-build.txt" 2>&1; log "demo build exit $?"
"$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/final-vitest.txt" 2>&1; log "vitest exit $?"
"$G" --light --timeout 15 -- npm run typecheck > "$O/final-typecheck.txt" 2>&1; log "typecheck exit $?"
mv "$T/dist-demo" "$CURE" && log "demo moved"
node "$D/tools/eager.mjs" "$D/tools/out/demo-stack" "$CURE" > "$O/eager-stack-cure-r3.txt" 2>&1; log "eager exit $?"
"$G" --timeout 20 -- bash "$D/tools/marks/build.sh" cure a marks-cure3 > "$O/marks-build-cure3.txt" 2>&1; log "marks build exit $?"
git -C "$T" checkout -q -f cure
M=$O/marks; R=$D/tools/marks/run.sh; FOLD="sel,fold,comp,clipped,late,far,skip,misc"
"$G" --timeout 40 -- bash "$R" marks-cure3 a chromium "$M/cure3" probe.mjs > "$M/log-chromium-cure3.txt" 2>&1; log "marks chromium probe cure3 exit $?"
"$G" --timeout 30 -- bash "$R" marks-cure3 a chromium "$M/cure3" fold-probe.mjs "$FOLD" final > "$M/log-chromium-fold3.txt" 2>&1; log "marks chromium fold cure3 exit $?"
P=$D/tools/depth/gates.mjs; Q=$O/depth
MAIN="390x844,390x844:dark,1440x900,1440x900:dark"
WIDE="360x800,768x1024,1024x768,1920x1080"
cd "$D/tools/depth" || exit 1
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$Q/chromium-cure.json" cover,scroll,still,name,restraint,leak "$MAIN" > "$Q/log-chromium-cure.txt" 2>&1; log "depth chromium cure exit $?"
"$G" --timeout 30 -- node "$P" chromium "$CURE" "$Q/chromium-cure-wide.json" cover,scroll "$WIDE" > "$Q/log-chromium-cure-wide.txt" 2>&1; log "depth chromium cure wide exit $?"
"$G" --timeout 30 --cpu-cores 0 -- node "$P" chromium "$CURE" "$Q/chromium-cure-cost.json" cost "390x844,1440x900" > "$Q/log-chromium-cure-cost.txt" 2>&1; log "depth chromium cure cost exit $?"
"$G" --timeout 10 -- node "$P" chromium "$D/tools/out/demo-cure2" "$Q/chromium-r1-leak.json" leak "1440x900" > "$Q/log-chromium-r1-leak.txt" 2>&1; log "depth chromium r1 leak exit $?"
"$G" --timeout 10 -- node "$P" chromium "$D/tools/out/demo-stack" "$Q/chromium-base.json" restraint,name,leak "390x844,1440x900" > "$Q/log-chromium-base.txt" 2>&1; log "depth chromium base exit $?"
"$G" --timeout 30 --exclusive webkit -- node "$P" webkit "$CURE" "$Q/webkit-cure.json" cover,scroll,still,name,restraint,cost,leak "$MAIN" > "$Q/log-webkit-cure.txt" 2>&1; log "depth webkit cure exit $?"
"$G" --timeout 30 --exclusive webkit -- node "$P" webkit "$CURE" "$Q/webkit-cure-wide.json" cover,scroll "$WIDE" > "$Q/log-webkit-cure-wide.txt" 2>&1; log "depth webkit cure wide exit $?"
"$G" --timeout 40 --exclusive webkit -- bash "$R" marks-cure3 a webkit "$M/cure3" probe.mjs > "$M/log-webkit-cure3.txt" 2>&1; log "marks webkit probe cure3 exit $?"
"$G" --timeout 30 --exclusive webkit -- bash "$R" marks-cure3 a webkit "$M/cure3" fold-probe.mjs "$FOLD" final > "$M/log-webkit-fold3.txt" 2>&1; log "marks webkit fold cure3 exit $?"
log done
