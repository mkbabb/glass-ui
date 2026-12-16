#!/usr/bin/env bash
# b7.sh: MEASURE-12 part H.4 (RU-305): the reader that printed the grid-light 1.001 (m9/ink9.mjs) on that cell, three
# times, beside m12/gridread12.mjs's pixels, on the current build's demo page. One browser at a time.
cd "$(dirname "$0")/.."
bash m12/serve12.sh /Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip dist-tip 5592 -- bash -c '
  for k in 1 2 3; do node m9/ink9.mjs 5592 m12-grid$k --engine chromium --pages nav --grounds grid; done'
