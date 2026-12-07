#!/usr/bin/env bash
# r30run10.sh <state> <engine> [runs]: MEASURE-10 part H5 (RU-182). The return run judged by r30m: <runs> (default 20)
# probes of p3-swap-return-30 on the dev server (5594) with <state> (`tip`, or a plant of m10/plant10.py applied, reverted
# after, the tree checked clean), each run's rows in rows/m10-r30-<state>/<k>/, one guarded run per engine (WebKit
# `--exclusive webkit`), its start load by m10/at10.sh; then m9m/r30m.mjs and the WebKit row clock. Log:
# logs/m10-r30-<state>.<engine>.txt.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
ST="$1"; EN="$2"; N="${3:-20}"; R="$H/../rows/m10-r30-$ST"; log="$L/m10-r30-$ST.$EN.txt"
"$H/m10/serve10.sh" plant fresh > "$log" 2>&1
revert() { [ "$ST" != tip ] && [ -d "$T/.s9-orig/$ST" ] && python3 "$H/m10/plant10.py" "$T" "$ST" revert >> "$log" 2>&1; return 0; }
trap revert EXIT INT TERM
[ "$ST" != tip ] && { python3 "$H/m10/plant10.py" "$T" "$ST" apply >> "$log" 2>&1 || exit 2; sleep 4; }
cmd=""; for k in $(seq 1 "$N"); do mkdir -p "$R/$k"; rm -f "$R/$k"/*."$EN".*; cmd="$cmd node probe.mjs $W dock-wi8 scenarios-m3/p3-swap-return-30.json --port 5594 --engine $EN --out ../rows/m10-r30-$ST/$k --no-strip 2>&1 | tail -1;"; done
FL=(); [ "$EN" = webkit ] && FL=(--exclusive webkit)
(cd "$H" && "$G" ${FL[@]+"${FL[@]}"} --timeout 45 -- "$H/m10/at10.sh" "r30-$ST.$EN" sh -c "$cmd") >> "$log" 2>&1; rc=$?
revert; trap - EXIT; python3 "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN" >> "$log"; exit 3; }
[ $rc = 75 ] && { echo "guard REFUSED" >> "$log"; exit 75; }
echo "-- r30m" >> "$log"; node "$H/m9m/r30m.mjs" "$R" 2>&1 | grep -E "^$EN" >> "$log"
[ "$EN" = webkit ] && { echo "-- the WebKit row clock (RU-150)" >> "$log"; node "$H/m10/clock10.mjs" $(ls "$R"/*/*.webkit.*.rows.json) | tail -1 >> "$log"; }
grep -E "^$EN:|clock10:" "$log"
