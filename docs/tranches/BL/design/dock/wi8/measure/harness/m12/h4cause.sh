#!/usr/bin/env bash
# h4cause.sh <engine>: MEASURE-12 part H.4, the cause reads on the current build's src planted with diag-carrier+diag-fit
# (m12/plant12.py; the demo page dist-diag-carrier_diag-fit and the invitation-form page wdist-diag-carrier_diag-fit),
# run inside ONE guarded run (WebKit: `--exclusive webkit`):
#   RU-314, RU-272, RU-270  p3-swap-xf-fine/-coarse/-dark, five takes each (m12/probe12.mjs: rows and the carrier's log)
#   RU-275                  the twelve reversal cells (p3-rev-*), one take each
#   RU-286                  p3-seat-long-coarse, two takes (the aims with d and v before and after the floor)
#   RU-276                  p3-seatset-rm (the dip's seats beside ink10's overlap)
#   RU-272, RU-270          m12/h4lines12.mjs (the line walk and the corner per sync on w-xf, speedtest, w-tallrow)
#   RU-282                  m12/pwords12.mjs on the tip and on M0, S1, S3 and S7 (each tree's dist-diag-fit)
#   RU-287, RU-288          m12/press12.mjs on the invitation-form page (glide, menu, menumid; eight takes each)
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
D=dist-diag-carrier_diag-fit
cd "$H"
[ "${SKIP_DIAG:-0}" = 1 ] || bash m12/serve12.sh "$T" "$D" 5592 -- bash m12/h4diag.sh "$E"
[ "${SKIP_PW:-0}" = 1 ] || for c in 44fbb2e03 a8eeea00e 4ab6fa333 b9383313f; do
  bash m12/serve12.sh "$W/.m12-c-$c" dist-diag-fit 5593 -- node m12/pwords12.mjs 5593 "$c" "../logs/m12-h4-pwords-$c.$E.json" --engine "$E"
done
[ "${SKIP_PRESS:-0}" = 1 ] || node m12/press12.mjs "$E" "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-h4-press.$E.json"
