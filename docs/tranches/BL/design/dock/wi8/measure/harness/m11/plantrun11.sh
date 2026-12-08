#!/usr/bin/env bash
# plantrun11.sh <plant> <cells...>: MEASURE-11 part H, one plant read on a BUILD (RULINGS-10's order: "a plant whose
# clause depends on ground, timing or touch is read on a build"; every eleventh plant is read so). The plant applied to
# .m10-tip's src (m11/plant11.py), the demo built (m11/buildplant11.sh, which reverts it and checks the tree clean) and
# kept as .m10-tip/dist-plant-<plant> until its WebKit leg is read (m11/plantwk11.sh deletes it), served by vite preview
# on 5592 inside the run, each probe cell read in Chromium (guarded), rows to rows/m11-plant-<plant>/. The tip's rows for
# the same cells are part M's (rows/m10m/, the same src built the same way). Log: logs/m11-plant-<plant>.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
P="$1"; shift; log="$L/m11-plant-$P.txt"
echo "== $P cells: $* $(date '+%F %T') (load $(sysctl -n vm.loadavg))" > "$log"
"$H/m11/buildplant11.sh" "$P" >> "$log" 2>&1 || { echo "build failed" >> "$log"; exit 3; }
rm -rf "$T/dist-plant-$P"; mv "$T/dist-plant" "$T/dist-plant-$P"; echo "$(date '+%F %T') dist-plant-$P kept for its WebKit leg" >> "$L/m11-disk.log"
mkdir -p "$R/m11-plant-$P"; rm -f "$R/m11-plant-$P"/*.chromium.*
echo "-- chromium $(date '+%T') (load $(sysctl -n vm.loadavg))" >> "$log"
(cd "$H" && $G --timeout 45 -- "$H/m11/onbuild11.sh" "dist-plant-$P" chromium "../rows/m11-plant-$P" "$@") >> "$log" 2>&1
echo "chromium rc=$?" >> "$log"
gzip -f "$R/m11-plant-$P"/*.rows.json 2>/dev/null
echo "== chromium done $(date '+%F %T')" >> "$log"
