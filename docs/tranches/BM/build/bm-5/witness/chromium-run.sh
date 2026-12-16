#!/usr/bin/env bash
# The Chromium probe over every cell, from the pages build-harness.sh built: v11.3.0 (base)
# and the round-3 cure (cure, branch cure3) for every cell, and the round-2 cure (r2,
# branch cure2) as well for the five cells the round-2 critique asked for. One browser for
# the run, a new context per cell, both closed in a finally; the static server stops on exit.
# Usage: guarded --timeout 60 -- bash chromium-run.sh [--cells a,b]
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5
W="$LANE/witness"
for p in base r2 cure; do
    [ -f "$LANE/trees/harness-$p/harness.html" ] || { echo "page $p not built" >&2; exit 2; }
done
out="${OUT:-results/chromium.json}"
cd "$W" && node probe.mjs chromium --out "$out" "$@" | tee "${out%.json}.log"
