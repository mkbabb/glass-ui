#!/usr/bin/env bash
# r30b10.sh <state> <engine> [runs]: MEASURE-10 part H5 (RU-182). The return run judged by r30m on builds: <runs>
# (default 20) probes of p3-swap-return-30, `tip` on dist-m10 (5591), any other state on dist-plant (5592), which the
# caller built with m10/buildplant10.sh <state> (a plant judged against the tip read the same way, RU-177). The dev server
# took 4.5 min a probe on 2026-12-06 (r30run10.sh's tip run, killed at its 45 min), the preview 7 s. One guarded run per
# engine (WebKit `--exclusive webkit`), its start load by m10/at10.sh; then m9m/r30m.mjs and, for WebKit, the row clock
# (RU-150). Rows rows/m10-r30b-<state>/<k>/, log logs/m10-r30b-<state>.<engine>.txt.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
ST="$1"; EN="$2"; N="${3:-20}"; LB="${R30B_TAG:-$ST}"; R="$H/../rows/m10-r30b-$LB"; log="$L/m10-r30b-$LB.$EN.txt"  # R30B_TAG: part M names its rows
if [ "$ST" = tip ]; then K=prev; PORT=5591; else K=pprev; PORT=5592; fi
"$H/m10/serve10.sh" "$K" fresh > "$log" 2>&1
cmd=""; for k in $(seq 1 "$N"); do mkdir -p "$R/$k"; rm -f "$R/$k"/*."$EN".*; cmd="$cmd node probe.mjs $W dock-wi8 scenarios-m3/p3-swap-return-30.json --port $PORT --engine $EN --out ../rows/m10-r30b-$LB/$k --no-strip 2>&1 | tail -1 | cut -c1-120;"; done
FL=(); [ "$EN" = webkit ] && [ "${WK_HELD:-0}" != 1 ] && FL=(--exclusive webkit)  # WK_HELD=1: inside m10/wkbatch10.py's lock
(cd "$H" && "$G" ${FL[@]+"${FL[@]}"} --timeout 30 -- "$H/m10/at10.sh" "r30b-$LB.$EN" sh -c "$cmd") >> "$log" 2>&1; rc=$?
[ $rc = 75 ] && { echo "guard REFUSED" >> "$log"; exit 75; }
echo "-- r30m" >> "$log"; node "$H/m9m/r30m.mjs" "$R" 2>&1 | awk -v e="$EN" '$0 ~ "^"e":" {p=1; print; next} /^[a-z]+:/ {p=0} p' >> "$log"
[ "$EN" = webkit ] && { echo "-- the WebKit row clock (RU-150)" >> "$log"; node "$H/m10/clock10.mjs" $(ls "$R"/*/*.webkit.*.rows.json) | tail -1 >> "$log"; }
grep -E "^$EN:|clock10:" "$log"
