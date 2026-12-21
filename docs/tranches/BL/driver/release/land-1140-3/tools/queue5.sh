#!/usr/bin/env bash
# queue5.sh [step...]: round 2's reads of the new head (release/11.4.0 at cc6edbad5; the
# scratch tree's `land`, 905d955, the branch's tree outside docs/), one guarded run of this
# seat at a time, each step its own run; WebKit's under --exclusive webkit (the guard waits
# for the lock). A step the guard refuses or stops is logged with its code and the queue
# moves on, never retrying; while the guard's disk flag is set the queue waits before its
# next step. Log: readings/r2/queue.log; each step's output in readings/r2/q/<step>.txt.
#   c-latch, w-latch       the latch lane's whole witness and the critics' cells, on
#                          trees/latch-dist-r2 (built from 905d955)
#   c-browser, w-browser   test:browser on the tree at `land`
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings/r2; Q=$R/queue.log; O=$R/q
cd "$L" || exit 2
[ -d "$L/trees/t/.git" ] && [ "$(git -C "$L/trees/t" rev-parse --show-toplevel)" = "$L/trees/t" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$L/trees/t" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
mkdir -p "$O" "$R/bm6"
log() { echo "$(date '+%H:%M:%S') $*" >> "$Q"; }
W() { "$G" --exclusive webkit --timeout "$1" -- "${@:2}"; }
C() { "$G" --timeout "$1" -- "${@:2}"; }
BROWSER="cd $L/trees/t && node node_modules/vitest/vitest.mjs run --config $L/tools/browser/vitest.browser.land.config.mts --no-file-parallelism"
LATCH() { echo "node tools/latch/witness.mjs --dist trees/latch-dist-r2 --engine $1 --label witness-r2; node tools/latch/attack3.mjs --dist trees/latch-dist-r2 --engine $1 --label attack-r2 --views 1440x900,390x844 --cells inverse,siteauto,pseudo,focusstop,focusleft,focusbox"; }
waitdisk() {
  local f=/Users/mkbabb/.claude/guard/DISK-LOW said=0
  while [ -e "$f" ]; do
    [ $said = 0 ] && log "waiting: DISK-LOW ($(head -1 "$f" 2>/dev/null))" && said=1
    sleep 60
  done
  [ $said = 1 ] && log "DISK-LOW cleared"
  return 0
}
for s in "${@:-c-latch c-browser w-latch w-browser}"; do
  for s1 in $s; do
    waitdisk; log "start $s1"
    case $s1 in
      c-latch) C 30 bash -c "$(LATCH chromium)" > "$O/$s1.txt" 2>&1; rc=$? ;;
      w-latch) W 30 bash -c "$(LATCH webkit)" > "$O/$s1.txt" 2>&1; rc=$? ;;
      c-browser) C 60 env PRESENT_OUT=$R/bm6/head-chromium bash -c "$BROWSER" > "$O/$s1.txt" 2>&1; rc=$? ;;
      w-browser) W 60 env GLASS_BROWSER=webkit PRESENT_OUT=$R/bm6/head-webkit bash -c "$BROWSER" > "$O/$s1.txt" 2>&1; rc=$? ;;
      *) log "no step $s1"; rc=2 ;;
    esac
    log "end $s1 rc=$rc $(grep -E 'Test Files|Tests |REFUSED|DISK' "$O/$s1.txt" 2>/dev/null | tail -2 | tr '\n' ' ')"
  done
done
log "queue done"
