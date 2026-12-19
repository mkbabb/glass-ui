#!/usr/bin/env bash
# cov13.sh map: MEASURE-13 part H.2, RU-335. Maps each witness's tour (m13/cov13.mjs, .m10-tip/m13-cov/tour.<w>.json)
# through m12/covmap12.mjs with no unit coverage (an empty directory), then m13/covread13.py. No browser.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
mkdir -p "$T/m13-cov/unit-empty"
for w in resize swipe long grasp posbox; do
  [ -e "$T/m13-cov/tour.$w.json" ] && node "$H/m12/covmap12.mjs" map "$T" "$T/m13-cov/unit-empty" "$T/m13-cov/tour.$w.json" "$T/dist-tip" "$L/m13-cov-selectors.01bbb68e7.json" "$L/m13-cov-$w" > /dev/null 2>&1
done
python3 -I "$H/m13/covread13.py" "$L" | tee "$L/m13-cov-witness.txt"
