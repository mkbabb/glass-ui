#!/usr/bin/env bash
# run13.sh <label> <chromium|webkit> <dist-dir> <port> -- <cmd...>: MEASURE-13 part H. One browser run: the build
# <dist-dir> of .m10-tip served by vite preview on <port> (m12/serve12.sh, a child of the run, stopped on exit) and
# <cmd> run from the harness directory, inside one guarded run: Chromium's headless shell with --cpu-cores 0, or
# WebKit 2287 under --exclusive webkit. The start load (1-minute) and the end go to logs/m13-q.log; a start over 36 is
# printed "DOES NOT COUNT" (the ready list's load) and the caller takes the run again.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; LAB="$1"; ENG="$2"; DIST="$3"; PORT="$4"; shift 5
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
case "$ENG" in webkit) FLAGS=(--exclusive webkit --timeout 60);; *) FLAGS=(--cpu-cores 0 --timeout 60);; esac
echo "$(date '+%F %T') $LAB.$ENG queued ($DIST :$PORT) load $(sysctl -n vm.loadavg)" >> "$L/m13-q.log"
$G "${FLAGS[@]}" -- bash -c '
  ld=$(sysctl -n vm.loadavg | awk "{print \$2}"); echo "$(date "+%F %T") '"$LAB.$ENG"' start load $ld$(awk -v l="$ld" "BEGIN{if (l>36) print \" DOES NOT COUNT (over 36)\"}")" >> "'"$L"'/m13-q.log"
  exec bash "'"$H"'/m12/serve12.sh" "'"$T"'" "'"$DIST"'" "'"$PORT"'" -- "$@"' _ "$@"
rc=$?; echo "$(date '+%F %T') $LAB.$ENG rc=$rc" >> "$L/m13-q.log"; exit $rc
