#!/usr/bin/env bash
# pw10.sh <label> <state> <engine> <config> <projects> [sites...] [-g <grep>]: MEASURE-10 part H. One Playwright run of
# the tree's specs against .m10-tip's dev server (5594, which reads src live), the state being `tip` or a plant or
# candidate of m10/plant10.py (applied before, reverted after, also on exit, and the tree checked clean). <engine> is
# chromium (no lock) or webkit (`guarded --exclusive webkit`, WebKit 2287 by the config; with WK_HELD=1, inside an
# m10/wkbatch10.py batch that holds the lock, plain `guarded`). <projects> is a comma list.
# Out: logs/m10-pw/<label>.<state>.<engine>.{log,json}; the 1-minute load at the start in the log and in m10-q.log.
# A run the guard refuses (rc 75) stops here with rc 75. --workers=1, retries 0.
# H4 (RU-151): the run goes through m10/at10.sh, which records its start load as the guard read it (logs/m10-load.log); a
# run that started over 36 does not count and is taken again, up to twice more. H4 (RU-167): a test that ended on its
# own timeout (m10/timeout10.py) is read once more, alone, in a run that counts, as <label>.reread; both readings are
# printed (m10/pwsum10.py) and the re-read counts. PW_TIMEOUT=<ms> sets the first reading's test timeout (the re-read's
# is the config's): the harness's own plant for the re-read.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
LAB="$1"; ST="$2"; EN="$3"; CFG="$4"; PR="$5"; shift 5
SITES=(); GREP=""
while [ $# -gt 0 ]; do case "$1" in -g) GREP="$2"; shift 2;; *) SITES+=("$1"); shift;; esac; done
mkdir -p "$L/m10-pw"; out="$L/m10-pw/$LAB.$ST.$EN"
revert() { [ "$ST" != tip ] && [ -d "$T/.s9-orig/$ST" ] && python3 "${PLANT_PY:-$H/m10/plant10.py}" "$T" "$ST" revert >> "$out.log" 2>&1; return 0; }
trap revert EXIT INT TERM
ld="$(sysctl -n vm.loadavg)"
echo "== $LAB [$ST] $EN $CFG $PR ${SITES[*]-} ${GREP:+-g \"$GREP\"} $(date '+%F %T') load $ld" > "$out.log"
echo "$(date '+%F %T') pw10 $LAB $ST $EN start load $ld" >> "$L/m10-q.log"
"$H/m10/serve10.sh" plant fresh >> "$out.log" 2>&1
if [ "$ST" != tip ]; then python3 "${PLANT_PY:-$H/m10/plant10.py}" "$T" "$ST" apply >> "$out.log" 2>&1 || { echo "apply failed" >> "$out.log"; exit 2; }; fi
P=(); IFS=, read -ra PS <<< "$PR"; for p in "${PS[@]}"; do P+=("--project=$p"); done
FL=(); [ "$EN" = webkit ] && [ "${WK_HELD:-0}" != 1 ] && FL=(--exclusive webkit)
# one counted Playwright run: <json-out> <log> <timeout-flag or ""> <sites...>
pwrun() {
  local jo="$1" lo="$2" to="$3"; shift 3; local k rc=0 ld
  for k in 1 2 3; do
    (cd "$T" && GLASS_UI_DEMO_URL=http://127.0.0.1:5594 RO_LOOP_WEBKIT=1 PI_REPORT="$jo" PLAYWRIGHT_JSON_OUTPUT_NAME="$jo" "$G" ${FL[@]+"${FL[@]}"} --timeout 45 -- "$H/m10/at10.sh" "$(basename "$lo" .log)#$k" node node_modules/@playwright/test/cli.js test -c "tests-visual/$CFG" "$@" ${GREP:+-g "$GREP"} ${P[@]+"${P[@]}"} --workers=1 --retries=0 ${to:+"$to"} --reporter=list,json --output="$T/.pw-out") >> "$lo" 2>&1
    rc=$?; rm -rf "$T/.pw-out"
    ld="$(grep " $(basename "$lo" .log)#$k start load" "$L/m10-load.log" | tail -1)"
    echo "rc=$rc $(date '+%F %T') | ${ld#* * }" >> "$lo"
    [ $rc = 75 ] && return 75
    case "$ld" in *"DOES NOT COUNT"*) echo "== the run started over 36: does not count; taken again" >> "$lo";; *) return $rc;; esac
  done
  return $rc
}
pwrun "$out.json" "$out.log" "${PW_TIMEOUT:+--timeout=$PW_TIMEOUT}" ${SITES[@]+"${SITES[@]}"}; rc=$?
if [ $rc != 75 ] && [ -s "$out.json" ]; then
  TO=(); while read -r site proj; do TO+=("$site"); done < <(python3 "$H/m10/timeout10.py" "$out.json" | sort -u)
  if [ ${#TO[@]} -gt 0 ]; then
    echo "== RU-167: ${#TO[@]} test(s) ended on their own timeout: ${TO[*]}; read once more" >> "$out.log"
    : > "$out.reread.log"; pwrun "$out.reread.json" "$out.reread.log" "" $(printf '%s\n' "${TO[@]}" | sort -u); rr=$?
    [ $rr = 75 ] && rc=75
    { echo "== first reading"; python3 "$H/m10/pwsum10.py" "$out.json" | grep -F -f <(printf '%s \n' "${TO[@]}" | sort -u); echo "== the re-read (counts)"; python3 "$H/m10/pwsum10.py" "$out.reread.json"; } >> "$out.log" 2>&1
  fi
fi
revert; trap - EXIT
python3 "$H/pm/clean.py" "$T" >> "$out.log" 2>&1 || { echo "TREE NOT CLEAN" >> "$out.log"; exit 3; }
[ $rc = 75 ] && { echo "guard REFUSED" >> "$out.log"; exit 75; }
grep -E "^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)|✘" "$out.log" | sed 's/^/  /'
[ -f "$out.reread.log" ] && grep -E "^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)|✘" "$out.reread.log" | sed 's/^/  re-read: /'
exit 0
