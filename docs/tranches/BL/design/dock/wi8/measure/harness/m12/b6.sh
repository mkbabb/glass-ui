#!/usr/bin/env bash
# b6.sh: MEASURE-12 part H.4, the two ink reads taken once the disk gate cleared (one guarded Chromium run on the current
# build's demo page): the grid-light 1.001 for cause (RU-305, m12/gridread12.mjs; crops kept in crops-m12/grid/) and the
# current marks three times for their median (RU-285, m9/ink9.mjs on the g15 plants' pages and grounds).
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
cd "$H"
bash m12/serve12.sh "$T" dist-tip 5592 -- bash -c '
  node m12/gridread12.mjs 5592 ../crops-m12/grid ../logs/m12-h4-grid.chromium.json
  for k in 1 2 3; do node m9/ink9.mjs 5592 m12-marks$k --engine chromium --pages nav,action-row,canvas-tools,dials --grounds field,flat --base ../logs/m8-ink-base.chromium.json; done'
