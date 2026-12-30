#!/usr/bin/env bash
# wk-run.sh <cmd>...: inside a `guarded --exclusive webkit` call; raises wk.on while it runs, so
# this seat's other runs give way (yield.sh).
set -euo pipefail
ON=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142/readings/wk.on
touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 6; "$@"
