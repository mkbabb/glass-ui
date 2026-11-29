#!/usr/bin/env bash
# r-chromium.sh: the builder's witnesses re-read on the critic's trees in Chromium.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
STATUS=0
for t in base cure; do
  ./run.sh ../trees/critic-$t 5791 chromium $t tap:select-,pop- press move halo || STATUS=$?
  REKA_DIR=$R211 ./run.sh ../trees/critic-$t 5793 chromium ${t}211 lf:dialog,sheet || STATUS=$?
done
exit $STATUS
