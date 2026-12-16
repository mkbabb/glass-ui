#!/usr/bin/env bash
# marks312.sh: MEASURE-12 part M (RU-312, G-12's mark scan on a plain build): the invitation-form page built with MARKS
# forced true (ru312-marks), its script scanned for the trace marks, beside the one build's page. The plant's build is
# deleted once read. Log: logs/m12m-plant-ru312-marks.txt.
set -u; H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
bash "$H/m12m/build12m.sh" ru312-marks wpage || exit 2
for d in wdist-tip wdist-ru312-marks; do echo "$d: $(cat "$T/$d"/assets/*.js | grep -oE 'dock:(read|reread|write|flags)' | sort | uniq -c | tr '\n' ' ') marks; import.meta.env $(cat "$T/$d"/assets/*.js | grep -c 'import\.meta\.env')"; done > "$L/m12m-plant-ru312-marks.txt"
rm -rf "$T/wdist-ru312-marks"; echo "$(date '+%F %T') removed $T/wdist-ru312-marks (read)" >> "$L/m12-disk.log"
