#!/usr/bin/env bash
# webkit1.sh: the row's witness in Playwright's WebKit, base (r2b) then cure (r2c), in one
# session. Run under guarded --exclusive webkit. Critic round 2.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204/critic-r2/tools/run.sh
echo "$(date '+%H:%M:%S') webkit1 start"
"$R" r2b webkit witness-base-webkit
"$R" r2c webkit witness-cure-webkit
echo "$(date '+%H:%M:%S') webkit1 done"
