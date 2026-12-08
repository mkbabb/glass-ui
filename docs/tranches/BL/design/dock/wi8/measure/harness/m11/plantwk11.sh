#!/usr/bin/env bash
# plantwk11.sh <plant>=<cell,cell> ... (a side cell's command in a cell list is written with `+` for its spaces and
# `@E` for the engine: node+m10/cells10.mjs+5592+m11-plant-x+--engine+@E+--only+conc): MEASURE-11 part H, the WebKit legs of several plants in ONE `guarded --exclusive
# webkit` run (WebKit 2287; one lock taken for the batch). Each plant's kept build (.m10-tip/dist-plant-<plant>) is served
# and its cells read into rows/m11-plant-<plant>/ (m11/onbuild11.sh); then the build is deleted. Log: logs/m11-plantwk.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
log="$L/m11-plantwk.txt"; echo "== $* $(date '+%F %T') (load $(sysctl -n vm.loadavg))" >> "$log"
cmd=""
for a in "$@"; do P="${a%%=*}"; C="${a#*=}"; args=""; IFS=, read -ra CS <<< "$C"; for c in "${CS[@]}"; do c="${c//+/ }"; c="${c//@E/webkit}"; args="$args \"$c\""; done; cmd="${cmd:+$cmd; }rm -f '$R/m11-plant-$P'/*.webkit.*; '$H/m11/onbuild11.sh' dist-plant-$P webkit '../rows/m11-plant-$P'$args"; done
(cd "$H" && $G --exclusive webkit --timeout 60 -- sh -c "$cmd") >> "$log" 2>&1
echo "webkit rc=$? $(date '+%F %T')" >> "$log"
for a in "$@"; do P="${a%%=*}"; gzip -f "$R/m11-plant-$P"/*.rows.json 2>/dev/null; rm -rf "$T/dist-plant-$P"; echo "$(date '+%F %T') dist-plant-$P deleted after its WebKit leg" >> "$L/m11-disk.log"; done
