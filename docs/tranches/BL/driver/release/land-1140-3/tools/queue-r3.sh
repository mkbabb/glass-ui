#!/usr/bin/env bash
# queue-r3.sh [step...]: the landing's round-2 reads after the first WebKit battery, one
# guarded run at a time, in order (this seat's one heavy run at a time). WebKit's runs go
# under --exclusive webkit and are kept short; Chromium's under the guard's browser pool.
# A step the guard refuses or stops is logged with its code and the queue moves on, never
# retrying. Log: readings/r3/queue.log.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings; Q=$R/r3/queue.log
cd "$L" || exit 2
log() { echo "$(date '+%H:%M:%S') $*" >> "$Q"; }
step() { local name="$1"; shift; log "start $name"; "$@" > "$R/r3/$name.txt" 2>&1; local rc=$?; log "end $name rc=$rc"; }
W() { "$G" --exclusive webkit --timeout "$1" -- "${@:2}"; }
C() { "$G" --timeout "$1" -- "${@:2}"; }
CG() { "$G" --cpu-cores 0 --timeout "$1" -- "${@:2}"; }
WG() { "$G" --exclusive webkit --cpu-cores 0 --timeout "$1" -- "${@:2}"; }
[ $# = 0 ] && set -- builds w-latch w-bm5 w-lanes2 w-glide w-p1 w-browser c-battery c-lanes2 c-glide c-p1 c-browser c-captures
for s in "$@"; do case $s in
builds)   step builds C 30 bash -c "bash tools/builds.sh hint-head:land && bash tools/build-p1.sh" ;;
w-latch)  step w-latch W 30 bash -c "LATCH_RED=0 LATCH_WITNESS=0 LATCH_TAG=wide bash tools/battery.sh webkit latch; for i in 1 2 3; do node tools/latch/witness.mjs --dist trees/latch-dist-head --engine webkit --label turn-head-\$i --cells turn; done" ;;
w-bm5)    step w-bm5 W 40 bash -c "cd tools/bm5; X=/Users/mkbabb/Library/Caches/ms-playwright/webkit-2370/pw_run.sh; ../within.sh 600 node clip.mjs webkit head > $R/bm5/clip-head-webkit-2.log 2>&1; echo clip-2311 rc=\$?; WEBKIT_EXE=\$X ../within.sh 600 node clip.mjs webkit head > $R/bm5/clip-head-webkit-2370.log 2>&1; echo clip-2370 rc=\$?; ../within.sh 600 node probe.mjs webkit --states head --out $R/bm5/r3-head-webkit-2.json > $R/bm5/r3-head-webkit-2.log 2>&1; echo r3-2311 rc=\$?; WEBKIT_EXE=\$X ../within.sh 600 node probe.mjs webkit --states head --out $R/bm5/r3-head-webkit-2370.json > $R/bm5/r3-head-webkit-2370.log 2>&1; echo r3-2370 rc=\$?" ;;
w-lanes2) step w-lanes2 W 45 bash -c "node tools/hint/witness.mjs --dist trees/hint-dist-head --engine webkit --label lane-head; node tools/shape/lane-witness.mjs --dist trees/shape-dist-head --engine webkit --label lane-cells-head --cells controls,theme,bar,seated,reach,opaque,focus" ;;
w-glide)  step w-glide WG 45 bash -c "cd tools/glide/witness && node glide.mjs webkit --states head && node probe.mjs webkit --states head --themes light,dark --out ../../../readings/glide/probe-head-webkit.json && node probe.mjs webkit --states red,head --cells heavy --themes light,dark --out ../../../readings/glide/heavy-webkit.json" ;;
w-p1)     step w-p1 W 60 bash tools/lanes-p1.sh webkit rows bm3 bm3player exits ;;
w-browser) step w-browser W 60 env GLASS_BROWSER=webkit PRESENT_OUT=$R/bm6/head-webkit bash -c "cd trees/t && node node_modules/vitest/vitest.mjs run --config $L/tools/browser/vitest.browser.land.config.mts --no-file-parallelism" ;;
c-battery) step c-battery C 90 env SHAPE_BUILDS=head SHAPE_TAG=final bash tools/battery.sh chromium latch shape hint bm5head ;;
c-lanes2) step c-lanes2 C 45 bash -c "node tools/hint/witness.mjs --dist trees/hint-dist-head --engine chromium --label lane-head; node tools/shape/lane-witness.mjs --dist trees/shape-dist-head --engine chromium --label lane-cells-head --cells controls,theme,bar,seated,reach,opaque,focus; node tools/shape/lane-witness.mjs --dist trees/shape-dist-head --engine chromium --label lane-census-head --cells census" ;;
c-glide)  step c-glide CG 45 bash -c "cd tools/glide/witness && node glide.mjs chromium --states head && node probe.mjs chromium --states head --themes light,dark --out ../../../readings/glide/probe-head-chromium.json && node probe.mjs chromium --states red,head --cells heavy --themes light,dark --out ../../../readings/glide/heavy-chromium.json" ;;
c-p1)     step c-p1 C 60 bash tools/lanes-p1.sh chromium rows bm3 bm3player exits ;;
c-browser) step c-browser C 60 env PRESENT_OUT=$R/bm6/head-chromium bash -c "cd trees/t && node node_modules/vitest/vitest.mjs run --config $L/tools/browser/vitest.browser.land.config.mts --no-file-parallelism" ;;
c-captures) step c-captures C 30 node tools/shape/capture.mjs --dist trees/shape-dist-head --out $L/captures/head ;;
*) log "no step $s" ;;
esac; done
log "queue done ($*)"
