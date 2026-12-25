#!/usr/bin/env bash
# pw15m.sh: MEASURE-15 part M (m14/pw14.sh with m15m/plant15mm.py and its logs in logs/m15m). pw14.sh <label> <state> <engine> <config> <projects> [sites...]: MEASURE-14 part H.4 (RU-392, RU-428), m13m/pw13m.sh with m15m/plant15mm.py's table. Its header follows.
# pw15m.sh: MEASURE-15 part M (m14/pw14.sh with m15m/plant15mm.py and its logs in logs/m15m). pw13m.sh <label> <state> <engine> <config> <projects> [sites...]: MEASURE-13 part M, m10/pw10.sh run INSIDE one guarded
# run (the queue's item carries the guard and m10/at10.sh's start load): the one tree's own published specs by
# Playwright (workers 1, retries 0) against the tree's dev server (m13m/dev13m.sh, 5594, which reads src live), with
# <state> `tip` or a plant of m13m/plant13m.py applied before and reverted after (also on exit). A test that ended on its
# own timeout is read once more alone (RU-167) and the re-read counts. Out: logs/m10-pw/<label>.<state>.<engine>.{log,json}
# (and .reread.*); the tree is checked equal to its ref after. PW_TREE (env) names another tree (its ref in <tree>/.ref). PW_GREP (env) narrows the run to the tests it matches.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T="${PW_TREE:-/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree}"
LAB="$1"; ST="$2"; EN="$3"; [ "$3" = chromium ] && export NODE_OPTIONS="--require $H/m15/gpu15.cjs" GPU14_LOG="$H/../logs/m15m/renderer-g14.log"; CFG="$4"; PR="$5"; shift 5; SITES=("$@")
mkdir -p "$L/m10-pw"; out="$L/m10-pw/$LAB.$ST.$EN"
revert() { [ "$ST" != tip ] && python3 -I "$H/m15m/plant15mm.py" "$T" "$ST" revert >> "$out.log" 2>&1; return 0; }
trap revert EXIT INT TERM
echo "== $LAB [$ST] $EN $CFG $PR ${SITES[*]-} $(date '+%F %T') load $(sysctl -n vm.loadavg)" > "$out.log"
if [ "$ST" != tip ]; then python3 -I "$H/m15m/plant15mm.py" "$T" "$ST" apply >> "$out.log" 2>&1 || { echo "apply failed" >> "$out.log"; exit 2; }; fi
P=(); IFS=, read -ra PS <<< "$PR"; for p in "${PS[@]}"; do P+=("--project=$p"); done
pwrun() { local jo="$1" lo="$2"; shift 2
  bash "$H/m15m/dev15m.sh" "$T" 5594 -- bash -c 'cd "$0" && GLASS_UI_DEMO_URL=http://127.0.0.1:5594 RO_LOOP_WEBKIT=1 PI_REPORT="$1" PLAYWRIGHT_JSON_OUTPUT_NAME="$1" node node_modules/@playwright/test/cli.js test -c "tests-visual/$2" "${@:3}" --workers=1 --retries=0 --reporter=list,json --output="$0/.pw-out" ${PW_GREP:+-g "$PW_GREP"}' "$T" "$jo" "$CFG" "$@" ${P[@]+"${P[@]}"} >> "$lo" 2>&1; echo "rc=$? $(date '+%F %T')" >> "$lo"; }
pwrun "$out.json" "$out.log" ${SITES[@]+"${SITES[@]}"}
if [ -s "$out.json" ]; then
  TO=(); while read -r site proj; do TO+=("$site"); done < <(python3 "$H/m10/timeout10.py" "$out.json" | sort -u)
  if [ ${#TO[@]} -gt 0 ]; then
    echo "== RU-167: ${#TO[@]} test(s) ended on their own timeout: ${TO[*]}; read once more" >> "$out.log"
    : > "$out.reread.log"; pwrun "$out.reread.json" "$out.reread.log" $(printf '%s\n' "${TO[@]}" | sort -u)
    { echo "== first reading"; python3 "$H/m10/pwsum10.py" "$out.json" | grep -F -f <(printf '%s \n' "${TO[@]}" | sort -u); echo "== the re-read (counts)"; python3 "$H/m10/pwsum10.py" "$out.reread.json"; } >> "$out.log" 2>&1
  fi
fi
revert; trap - EXIT
CLEAN_REF="$(cat "$T/.s13-ref" 2>/dev/null || cat "$T/.ref")" python3 -I "$H/pm/clean.py" "$T" >> "$out.log" 2>&1 || { echo "TREE NOT CLEAN" >> "$out.log"; exit 3; }
grep -E "^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)" "$out.log" | sed 's/^/  /'
exit 0
