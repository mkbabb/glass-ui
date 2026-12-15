#!/usr/bin/env bash
# h4cause2.sh <engine>: MEASURE-12 part H.4, the second cause batch (one guarded run): the probe cells on the diag build
# (m12/h4diag.sh), w-pwords with every read's log on M0 and S1 (RU-282: the regression first reads at S1), and the press
# takes (m12/press12.mjs) on the diag invitation-form page.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
cd "$H"
bash m12/serve12.sh "$T" dist-diag-carrier_diag-fit 5592 -- bash m12/h4diag.sh "$E"
for c in 44fbb2e03 a8eeea00e; do bash m12/serve12.sh "$W/.m12-c-$c" dist-diag-fit 5593 -- node m12/pwords12.mjs 5593 "$c" "../logs/m12-h4-pwords-$c.$E.json" --engine "$E"; done
node m12/press12.mjs "$E" "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-h4-press.$E.json"
