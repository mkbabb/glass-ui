#!/usr/bin/env bash
# queue4.sh [step...]: part 3's reads of the head (release/11.4.0 at ccfa0f049; the scratch
# tree's `land`, 2e30e0a, the branch's tree outside docs/), one guarded run of this seat at a
# time. WebKit's steps go under --exclusive webkit, each its own run, started only when the
# webkit lock is free (or when nothing else is left), so a WebKit step never waits while a
# Chromium step could run. A step the guard refuses or stops is logged with its code and the
# queue moves on, never retrying; while the guard's disk flag is set the queue waits before
# its next step. Log: readings/queue.log; each step's output in
# readings/q/<step>.txt. Steps:
#   pages      part 1's pages (build-p1.sh: the rows, BM-3's bundles and demo, the player),
#              then the hints', the glide's and BM-5's pages from `land`
#   c-browser, w-browser   test:browser (BM-6's presentations among them)
#   c-exits, w-exits       the exits gate's part 4 through the private-cache wrappers
#   c-shape, w-shape-a, w-shape-b   the corners fixes and the lane's cells on the head
#   c-latch, w-latch       the latch lane's whole witness and the critics' cells on the head
#   c-hint, w-hint         the hints' fixes, the lane's witness (judged) and r3 on the head
#   c-glide, w-glide       the glide lane's seeking, real-time and heavy cells on the head
#                          (Chromium on the GPU lane; WebKit's real-time run in 2370)
#   c-p1, w-p1             part 1's lanes: the carousel rows, BM-3's cells, BM-3's player
#   c-bm5, w-bm5           BM-5's cells and the clip cells on the head's page (WebKit's two
#                          long runs in 2370, where 2311 stalls)
#   c-captures             the corners captures on the head
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings; Q=$R/queue.log; O=$R/q
X70=/Users/mkbabb/Library/Caches/ms-playwright/webkit-2370/pw_run.sh
cd "$L" || exit 2
mkdir -p "$O" "$R/bm6" "$R/shape" "$R/hint" "$R/latch" "$R/glide" "$R/bm5" "$R/p1" "$R/exits"
log() { echo "$(date '+%H:%M:%S') $*" >> "$Q"; }
W() { "$G" --exclusive webkit --timeout "$1" -- "${@:2}"; }
WG() { "$G" --exclusive webkit --cpu-cores 0 --timeout "$1" -- "${@:2}"; }
C() { "$G" --timeout "$1" -- "${@:2}"; }
CG() { "$G" --cpu-cores 0 --timeout "$1" -- "${@:2}"; }
free() { python3 -I -c 'import fcntl,os,sys; fd=os.open(sys.argv[1], os.O_RDWR)
try: fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
except BlockingIOError: sys.exit(1)
fcntl.flock(fd, fcntl.LOCK_UN)' /Users/mkbabb/.claude/guard/slots/ex-webkit; }
BROWSER="cd $L/trees/t && node node_modules/vitest/vitest.mjs run --config $L/tools/browser/vitest.browser.land.config.mts --no-file-parallelism"
# A disk refusal is a wait: before each step, wait while the guard's disk flag is set.
waitdisk() {
  local f=/Users/mkbabb/.claude/guard/DISK-LOW said=0
  while [ -e "$f" ]; do
    [ $said = 0 ] && log "waiting: DISK-LOW ($(head -1 "$f" 2>/dev/null))" && said=1
    sleep 60
  done
  [ $said = 1 ] && log "DISK-LOW cleared"
  return 0
}
run() {
  local s=$1 rc; waitdisk; log "start $s"
  case $s in
  pages) C 40 bash -c "bash tools/build-p1.sh && bash tools/builds.sh hint-head:land glide-head:land bm5-head:land" > "$O/$s.txt" 2>&1; rc=$? ;;
  c-browser) C 60 env PRESENT_OUT=$R/bm6/head-chromium bash -c "$BROWSER" > "$O/$s.txt" 2>&1; rc=$? ;;
  w-browser) W 60 env GLASS_BROWSER=webkit PRESENT_OUT=$R/bm6/head-webkit bash -c "$BROWSER" > "$O/$s.txt" 2>&1; rc=$? ;;
  c-exits) C 20 bash tools/exits/part4-round3.sh chromium-phone chromium-desktop > "$O/$s.txt" 2>&1; rc=$? ;;
  w-exits) W 20 bash tools/exits/part4-round3.sh webkit-phone webkit-desktop > "$O/$s.txt" 2>&1; rc=$? ;;
  c-shape) C 40 bash -c "FIXES_OUT=$R/shape/fixes-head-chromium.json node tools/shape/fixes.mjs chromium head; node tools/shape/lane-witness.mjs --dist trees/shape-dist-head --engine chromium --label lane-cells-head --cells controls,theme,bar,seated,reach,opaque,focus" > "$O/$s.txt" 2>&1; rc=$? ;;
  w-shape-a) W 25 bash -c "FIXES_OUT=$R/shape/fixes-head-webkit-a.json node tools/shape/fixes.mjs webkit head option,stadium,subtree; node tools/shape/lane-witness.mjs --dist trees/shape-dist-head --engine webkit --label lane-cells-head --cells controls,theme,bar,seated,reach,opaque,focus" > "$O/$s.txt" 2>&1; rc=$? ;;
  w-shape-b) W 25 env FIXES_OUT=$R/shape/fixes-head-webkit-b.json node tools/shape/fixes.mjs webkit head opaque,flip > "$O/$s.txt" 2>&1; rc=$? ;;
  c-latch) C 30 bash -c "node tools/latch/witness.mjs --dist trees/latch-dist-head --engine chromium --label witness-head; node tools/latch/attack3.mjs --dist trees/latch-dist-head --engine chromium --label attack-head --views 1440x900,390x844 --cells inverse,siteauto,pseudo,focusstop,focusleft,focusbox" > "$O/$s.txt" 2>&1; rc=$? ;;
  w-latch) W 30 bash -c "node tools/latch/witness.mjs --dist trees/latch-dist-head --engine webkit --label witness-head; node tools/latch/attack3.mjs --dist trees/latch-dist-head --engine webkit --label attack-head --views 1440x900,390x844 --cells inverse,siteauto,pseudo,focusstop,focusleft,focusbox" > "$O/$s.txt" 2>&1; rc=$? ;;
  c-hint|w-hint) e=chromium; [ "$s" = w-hint ] && e=webkit
     ( [ $e = webkit ] && f=W || f=C; $f 40 bash -c "node tools/hint/probe.mjs --engine $e --builds head --cells reshow,turn,flip --label land; node tools/hint/witness.mjs --dist trees/hint-dist-head --engine $e --label lane-head && node tools/hint/judge.mjs readings/hint/lane-head-$e.json > readings/hint/lane-head-$e.md; node tools/hint/r3.mjs --engine $e --label head --builds head" ) > "$O/$s.txt" 2>&1; rc=$? ;;
  c-glide) CG 45 bash -c "cd tools/glide/witness && node glide.mjs chromium --states head --out ../../../readings/glide/seek-head-chromium.json; node probe.mjs chromium --states head --themes light,dark --out ../../../readings/glide/probe-head-chromium.json; node probe.mjs chromium --states head --cells heavy --themes light,dark --out ../../../readings/glide/heavy-head-chromium.json" > "$O/$s.txt" 2>&1; rc=$? ;;
  w-glide) WG 45 bash -c "cd tools/glide/witness && ../../within.sh 900 node glide.mjs webkit --states head --out ../../../readings/glide/seek-head-webkit.json; WEBKIT_EXE=$X70 ../../within.sh 1500 node probe.mjs webkit --states head --themes light,dark --out ../../../readings/glide/probe-head-webkit-2370.json; ../../within.sh 600 node probe.mjs webkit --states head --cells heavy --themes light,dark --out ../../../readings/glide/heavy-head-webkit.json" > "$O/$s.txt" 2>&1; rc=$? ;;
  c-p1) C 60 bash tools/lanes-p1.sh chromium rows bm3 bm3player > "$O/$s.txt" 2>&1; rc=$? ;;
  w-p1) W 60 bash tools/lanes-p1.sh webkit rows bm3 bm3player > "$O/$s.txt" 2>&1; rc=$? ;;
  c-bm5) C 60 bash tools/battery.sh chromium bm5head > "$O/$s.txt" 2>&1; rc=$? ;;
  w-bm5) W 60 bash -c "cd tools/bm5; WEBKIT_EXE=$X70 ../within.sh 900 node clip.mjs webkit head > $R/bm5/clip-head-webkit-2370.log 2>&1; echo clip-2370 rc=\$?; ../within.sh 300 node readout.mjs webkit head > $R/bm5/readout-head-webkit.log 2>&1; echo readout rc=\$?; ../within.sh 300 node probe4.mjs webkit --states head --out $R/bm5/r4-head-webkit.json > $R/bm5/r4-head-webkit.log 2>&1; echo r4 rc=\$?; ../within.sh 300 node probe-land.mjs webkit --states head --out $R/bm5/land-head-webkit.json > $R/bm5/land-head-webkit.log 2>&1; echo land rc=\$?; WEBKIT_EXE=$X70 ../within.sh 1200 node probe.mjs webkit --states head --out $R/bm5/r3-head-webkit-2370.json > $R/bm5/r3-head-webkit-2370.log 2>&1; echo r3-2370 rc=\$?" > "$O/$s.txt" 2>&1; rc=$? ;;
  c-captures) C 20 node tools/shape/capture.mjs --dist trees/shape-dist-head --out "$L/captures/head" > "$O/$s.txt" 2>&1; rc=$? ;;
  *) rc=2 ;;
  esac
  log "end $s rc=$rc"
}
NONW=(pages c-browser c-exits c-shape c-latch c-hint c-glide c-p1 c-bm5 c-captures)
WK=(w-browser w-exits w-shape-a w-shape-b w-latch w-hint w-glide w-p1 w-bm5)
if [ $# -gt 0 ]; then NONW=(); WK=(); for s in "$@"; do case $s in w-*) WK+=("$s") ;; *) NONW+=("$s") ;; esac; done; fi
DONE=" "
has() { case "$DONE" in *" $1 "*) true ;; *) false ;; esac; }
needs() { case $1 in w-hint|w-glide|w-p1|w-bm5) has pages || [ -d trees/hint-dist-head ] ;; *) true ;; esac; }
log "queue start (${NONW[*]:-} | ${WK[*]:-})"
while [ ${#NONW[@]} -gt 0 ] || [ ${#WK[@]} -gt 0 ]; do
  if [ ${#WK[@]} -gt 0 ] && needs "${WK[0]}" && { [ ${#NONW[@]} -eq 0 ] || free; }; then
    run "${WK[0]}"; DONE="$DONE${WK[0]} "; WK=("${WK[@]:1}")
  elif [ ${#NONW[@]} -gt 0 ]; then
    run "${NONW[0]}"; DONE="$DONE${NONW[0]} "; NONW=("${NONW[@]:1}")
  else
    log "waiting: ${WK[0]} needs a step not run"; break
  fi
done
log "queue done"
