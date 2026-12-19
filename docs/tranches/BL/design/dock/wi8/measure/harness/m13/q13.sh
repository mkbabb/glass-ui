#!/usr/bin/env bash
# q13.sh <item>...: MEASURE-13 part H, the resumed seat. Each item is one guarded browser run (m13/run13.sh: Chromium's
# headless shell with --cpu-cores 0, or WebKit 2287 under --exclusive webkit) or one build (m13/build13.sh, light), run
# one at a time in the order given. A run the guard refuses for the disk (rc 75 with DISK-LOW set) is waited for in the
# foreground (the flag clears above 60 GB) and then run as its own run; any other refusal stops the queue. Log:
# logs/m13-q.log (run13.sh's) and logs/m13-q13.log (this queue's).
#   items: build:<state>:<out>   wbuild:<state>:<out>   cells:<tag>:<dist>:<cells>[:<query>]   probe:<tag>:<dist>:<scenario,...>[:takes]
#          wb:<lab>:<state> (m13/w1121b13.sh build)   wr:<cells>:<trees> (its run, each engine in its own guarded run)
#          node:<tag>:<engines>:<cmd, {E} the engine>   (a browser run on its own)
#          srv:<tag>:<dist>[@engines]:<cmd, {E} the engine, {P} the port>   (a browser run against <dist> served by run13.sh)
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; QL="$L/m13-q13.log"
say() { echo "$(date '+%F %T') $*" | tee -a "$QL"; }
waitdisk() { local n=0; while [ -e ~/.claude/guard/DISK-LOW ]; do [ $((n % 10)) -eq 0 ] && say "waiting for the disk flag ($(head -1 ~/.claude/guard/DISK-LOW); $(df -h /Users | tail -1 | awk '{print $4}') free)"; n=$((n + 1)); sleep 60; done; }
run() { # run <label> <cmd...>, retried once after a disk wait
  local lab="$1"; shift
  for attempt in 1 2 3; do
    waitdisk; "$@"; local rc=$?
    if [ $rc -eq 75 ]; then if [ -e ~/.claude/guard/DISK-LOW ]; then say "$lab refused for the disk; waiting"; continue; else say "$lab REFUSED (rc 75, not the disk): the queue stops"; exit 75; fi; fi
    say "$lab rc=$rc"; return $rc
  done
}
P=5631
for it in "$@"; do
  IFS=: read -r kind a b c d <<< "$it"
  case "$kind" in
    build) run "build $a -> $b" bash "$H/m13/build13.sh" "$a" "$b";;
    wbuild) run "wbuild $a -> $b" bash "$H/m13/wbuild13.sh" "$a" "$b";;
    cells) for E in chromium webkit; do run "cells $a $E ($b: $c)" bash "$H/m13/run13.sh" "cells13-$a" "$E" "$b" "$P" -- node m13/cells13.mjs "$P" "$a" --engine "$E" --only "$c" ${d:+--q "$d"} > "$L/m13-cells-$a.$E.txt" 2>&1; done;;
    probe) for E in chromium webkit; do for k in $(seq 1 "${d:-1}"); do run "probe $a $E take$k ($b)" bash "$H/m13/run13.sh" "probe13-$a" "$E" "$b" "$P" -- bash -c 'for s in ${0//,/ }; do node m13/probe13.mjs /Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8 dock-wi8 "scenarios-m12/$s.json" --port '"$P"' --engine '"$E"' --out "../rows/m13-'"$a"'.'"$E"'/take'"$k"'" --no-strip 2>&1 | cut -c1-140; done' "$c" >> "$L/m13-probe-$a.$E.txt" 2>&1; done; done;;
    wb) run "w1121 build $a $b" bash "$H/m13/w1121b13.sh" build "$a" "$b";;
    wr) for E in chromium webkit; do case "$E" in webkit) FL=(--exclusive webkit --timeout 60);; *) FL=(--cpu-cores 0 --timeout 60);; esac; run "w1121 run $a [$b] $E" ~/.claude/guard/guarded "${FL[@]}" -- bash "$H/m13/w1121b13.sh" run "$E" "$a" "$b" >> "$L/m13-w1121-run.txt" 2>&1; done;;
    node) for E in ${b//,/ }; do case "$E" in webkit) FL=(--exclusive webkit --timeout 60);; *) FL=(--cpu-cores 0 --timeout 60);; esac; cmd="${c}${d:+:$d}"; cmd="${cmd//\{E\}/$E}"; run "node $a $E" ~/.claude/guard/guarded "${FL[@]}" -- bash -c "cd '$H' && $cmd" >> "$L/m13-node-$a.$E.txt" 2>&1; done;;
    srv) DD="${b%@*}"; ENGS="chromium webkit"; [ "$DD" != "$b" ] && ENGS="${b#*@}"; ENGS="${ENGS//,/ }"; b="$DD"; for E in $ENGS; do cmd="${c}${d:+:$d}"; cmd="${cmd//\{E\}/$E}"; cmd="${cmd//\{P\}/$P}"; run "srv $a $E ($b)" bash "$H/m13/run13.sh" "srv13-$a" "$E" "$b" "$P" -- bash -c "$cmd" >> "$L/m13-srv-$a.$E.txt" 2>&1; done;;
    *) say "unknown item $it";;
  esac
done
say "queue done: $*"
