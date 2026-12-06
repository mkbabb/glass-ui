#!/usr/bin/env bash
# pw10.sh <label> <state> <engine> <config> <projects> [sites...] [-g <grep>]: MEASURE-10 part H. One Playwright run of
# the tree's specs against .m10-tip's dev server (5594, which reads src live), the state being `tip` or a plant or
# candidate of m10/plant10.py (applied before, reverted after, also on exit, and the tree checked clean). <engine> is
# chromium (no lock) or webkit (`guarded --exclusive webkit`, WebKit 2287 by the config). <projects> is a comma list.
# Out: logs/m10-pw/<label>.<state>.<engine>.{log,json}; the 1-minute load at the start in the log and in m10-q.log.
# A run the guard refuses (rc 75) stops here with rc 75. --workers=1, retries 0.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
LAB="$1"; ST="$2"; EN="$3"; CFG="$4"; PR="$5"; shift 5
SITES=(); GREP=""
while [ $# -gt 0 ]; do case "$1" in -g) GREP="$2"; shift 2;; *) SITES+=("$1"); shift;; esac; done
mkdir -p "$L/m10-pw"; out="$L/m10-pw/$LAB.$ST.$EN"
revert() { [ "$ST" != tip ] && [ -d "$T/.s9-orig/$ST" ] && python3 "$H/m10/plant10.py" "$T" "$ST" revert >> "$out.log" 2>&1; return 0; }
trap revert EXIT INT TERM
ld="$(sysctl -n vm.loadavg)"
echo "== $LAB [$ST] $EN $CFG $PR ${SITES[*]} ${GREP:+-g \"$GREP\"} $(date '+%F %T') load $ld" > "$out.log"
echo "$(date '+%F %T') pw10 $LAB $ST $EN start load $ld" >> "$L/m10-q.log"
if [ "$ST" != tip ]; then python3 "$H/m10/plant10.py" "$T" "$ST" apply >> "$out.log" 2>&1 || { echo "apply failed" >> "$out.log"; exit 2; }; fi
P=(); IFS=, read -ra PS <<< "$PR"; for p in "${PS[@]}"; do P+=("--project=$p"); done
FL=(); [ "$EN" = webkit ] && FL=(--exclusive webkit)
(cd "$T" && GLASS_UI_DEMO_URL=http://127.0.0.1:5594 RO_LOOP_WEBKIT=1 PI_REPORT="$out.json" PLAYWRIGHT_JSON_OUTPUT_NAME="$out.json" "$G" ${FL[@]+"${FL[@]}"} --timeout 45 -- node node_modules/@playwright/test/cli.js test -c "tests-visual/$CFG" ${SITES[@]+"${SITES[@]}"} ${GREP:+-g "$GREP"} ${P[@]+"${P[@]}"} --workers=1 --retries=0 --reporter=list,json --output="$T/.pw-out") >> "$out.log" 2>&1
rc=$?; echo "rc=$rc $(date '+%F %T')" >> "$out.log"; rm -rf "$T/.pw-out"
revert; trap - EXIT
python3 "$H/pm/clean.py" "$T" >> "$out.log" 2>&1 || { echo "TREE NOT CLEAN" >> "$out.log"; exit 3; }
[ $rc = 75 ] && { echo "guard REFUSED" >> "$out.log"; exit 75; }
grep -E "^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)|✘" "$out.log" | sed 's/^/  /'
exit 0
