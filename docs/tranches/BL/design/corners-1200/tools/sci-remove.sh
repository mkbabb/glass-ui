#!/usr/bin/env bash
# sci-remove.sh <chip|none>: sci's four specs that press a remove button, on this lane's Chip or on the one sci has.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200
cd /Users/mkbabb/Programming/.u-build/grades-sci
git log -1 --format='sci %h %cd'
SCI_REF=$1 SCI_CACHE=${TMPDIR:-/tmp}/sci-remove ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 --configLoader native --config "$S/tools/sci-remove.config.mjs"
