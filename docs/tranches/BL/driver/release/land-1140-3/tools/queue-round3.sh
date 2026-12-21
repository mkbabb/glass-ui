#!/usr/bin/env bash
# queue-round3.sh: round 3's reads of the head (release/11.4.0 at the ratchet after C1; the
# scratch tree's `land`), one heavy run of this seat at a time. WebKit steps go under
# --exclusive webkit, each its own short run; one is started only when the webkit lock is
# free (or when nothing else is left), so a WebKit step never waits while a Chromium step
# could run. A step the guard refuses or stops is logged with its code and the queue moves
# on, never retrying. Log: readings/round3/queue.log; each step's output in
# readings/round3/<step>.txt.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings/round3; Q=$R/queue.log
cd "$L" || exit 2
mkdir -p "$R/bm6" "$R/shape"
log() { echo "$(date '+%H:%M:%S') $*" >> "$Q"; }
W() { "$G" --exclusive webkit --timeout "$1" -- "${@:2}"; }
C() { "$G" --timeout "$1" -- "${@:2}"; }
free() { python3 -I -c 'import fcntl,os,sys; fd=os.open(sys.argv[1], os.O_RDWR)
try: fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
except BlockingIOError: sys.exit(1)
fcntl.flock(fd, fcntl.LOCK_UN)' /Users/mkbabb/.claude/guard/slots/ex-webkit; }
DONE=" "
run() { # run <step>
  local s=$1 rc; log "start $s"
  case $s in
  shapehead) C 10 bash tools/builds.sh shape-head3:land > "$R/$s.txt" 2>&1; rc=$?
             diff -rq trees/shape-dist-c1cure trees/shape-dist-head3 >> "$R/$s.txt" 2>&1; echo "assets differ rc=$?" >> "$R/$s.txt" ;;
  build|typecheck|demo|eager|vitest|pack|verify|regen|dropdemo) bash tools/head3.sh "$s" > "$R/$s.txt" 2>&1; rc=$? ;;
  p1build) C 20 bash tools/build-p1.sh > "$R/$s.txt" 2>&1; rc=$? ;;
  c-fixes) FIXES_OUT=$R/shape/fixes-head3-chromium.json C 30 node tools/shape/fixes.mjs chromium head3 option,stadium,subtree,opaque,flip > "$R/$s.txt" 2>&1; rc=$? ;;
  c-lanes) C 30 node tools/shape/lane-witness.mjs --dist trees/shape-dist-head3 --engine chromium --label lane-cells-head3 --cells controls,theme,bar,seated,reach,opaque,focus > "$R/$s.txt" 2>&1; rc=$? ;;
  c-bm3) C 30 env CELLS=entrance,origin,reduced node tools/bm3/witness.mjs chromium cure "$R/bm3-chromium.json" > "$R/$s.txt" 2>&1; rc=$? ;;
  c-browser) PRESENT_OUT=$R/bm6/head-chromium bash tools/head3.sh browser > "$R/$s.txt" 2>&1; rc=$? ;;
  w-flip) FIXES_OUT=$R/flip-webkit.json W 25 node tools/shape/fixes.mjs webkit c1red,c1cure flip > "$R/flip-webkit.log" 2>&1; rc=$? ;;
  w-fixes-a) FIXES_OUT=$R/shape/fixes-head3-webkit-a.json W 20 node tools/shape/fixes.mjs webkit head3 option,stadium,subtree > "$R/$s.txt" 2>&1; rc=$? ;;
  w-fixes-b) FIXES_OUT=$R/shape/fixes-head3-webkit-b.json W 20 node tools/shape/fixes.mjs webkit head3 opaque > "$R/$s.txt" 2>&1; rc=$? ;;
  w-lanes) W 30 node tools/shape/lane-witness.mjs --dist trees/shape-dist-head3 --engine webkit --label lane-cells-head3 --cells controls,theme,bar,seated,reach,opaque,focus > "$R/$s.txt" 2>&1; rc=$? ;;
  w-bm3) W 30 env CELLS=entrance,origin,reduced node tools/bm3/witness.mjs webkit cure "$R/bm3-webkit.json" > "$R/$s.txt" 2>&1; rc=$? ;;
  w-browser) PRESENT_OUT=$R/bm6/head-webkit bash tools/head3.sh browser-webkit > "$R/$s.txt" 2>&1; rc=$? ;;
  *) rc=2 ;;
  esac
  DONE="$DONE$s "; log "end $s rc=$rc"
}
NONW=(shapehead build typecheck demo eager vitest p1build pack verify regen dropdemo c-fixes c-lanes c-bm3 c-browser)
WK=(w-flip w-fixes-a w-fixes-b w-lanes w-bm3 w-browser)
if [ $# -gt 0 ]; then NONW=(); WK=(); for s in "$@"; do case $s in w-*) WK+=("$s") ;; *) NONW+=("$s") ;; esac; done; fi
has() { case "$DONE" in *" $1 "*) true ;; *) false ;; esac; }
needs() { case $1 in w-fixes-a|w-fixes-b|w-lanes) has shapehead || [ -d trees/shape-dist-head3 ] ;; w-bm3) has p1build ;; *) true ;; esac; }
log "queue start (${NONW[*]:-} | ${WK[*]:-})"
while [ ${#NONW[@]} -gt 0 ] || [ ${#WK[@]} -gt 0 ]; do
  if [ ${#WK[@]} -gt 0 ] && needs "${WK[0]}" && { [ ${#NONW[@]} -eq 0 ] || free; }; then
    run "${WK[0]}"; WK=("${WK[@]:1}")
  elif [ ${#NONW[@]} -gt 0 ]; then
    run "${NONW[0]}"; NONW=("${NONW[@]:1}")
  else
    log "waiting: ${WK[0]} needs a step not run"; break
  fi
done
log "queue done"
