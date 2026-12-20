#!/usr/bin/env bash
# run.sh <label> <chromium|webkit> <dist-dir> <port> -- <cmd...>: MEASURE-13 part S. m13/run13.sh over this seat's tree
# (.s13-tree): the build <dist-dir> served by vite preview on <port> (m12/serve12.sh, a child of the run, stopped on
# exit) and <cmd> run from the harness directory, inside one guarded run: Chromium's headless shell with --cpu-cores
# 0, or WebKit 2287 under --exclusive webkit. Start load and end in logs/s13/q.log; a start over 36 is printed.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s13"; LAB="$1"; ENG="$2"; DIST="$3"; PORT="$4"; shift 5
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; G=~/.claude/guard/guarded
case "$ENG" in webkit) FLAGS=(--exclusive webkit --timeout 60);; *) FLAGS=(--cpu-cores 0 --timeout 60);; esac
echo "$(date '+%F %T') $LAB.$ENG queued ($DIST :$PORT) load $(sysctl -n vm.loadavg)" >> "$L/q.log"
$G "${FLAGS[@]}" -- bash -c '
  ld=$(sysctl -n vm.loadavg | awk "{print \$2}"); echo "$(date "+%F %T") '"$LAB.$ENG"' start load $ld$(awk -v l="$ld" "BEGIN{if (l>36) print \" DOES NOT COUNT (over 36)\"}")" >> "'"$L"'/q.log"
  exec bash "'"$H"'/m12/serve12.sh" "'"$T"'" "'"$DIST"'" "'"$PORT"'" -- "$@"' _ "$@"
rc=$?; echo "$(date '+%F %T') $LAB.$ENG rc=$rc" >> "$L/q.log"; exit $rc
