#!/usr/bin/env bash
# The exits gate's eight WebKit parts, inside one `guarded --exclusive webkit` call a project:
# wk-gate.sh <project>. Raises wk.on, so the seat's other runs give way.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
ON=$D/readings/wk.on; touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 8
bash "$D/tools/x-project.sh" "$1" 1 2 3 4
