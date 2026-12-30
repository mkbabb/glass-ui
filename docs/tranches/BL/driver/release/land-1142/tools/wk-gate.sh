#!/usr/bin/env bash
# The exits gate's four parts for one WebKit project, inside one `guarded --exclusive webkit` call:
# wk-gate.sh <project>.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
bash "$D/tools/x-project.sh" "$1" 1 2 3 4
