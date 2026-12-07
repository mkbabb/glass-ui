#!/usr/bin/env bash
# reads.sh: round 5's reads on the final pages, one run after another so no two overlap: Chromium
# (reads-c.sh), then WebKit in one hold of the WebKit lock (reads-wk.sh).
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/tools/r5
"$D/reads-c.sh"
"$D/reads-wk.sh"
