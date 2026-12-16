#!/usr/bin/env bash
# The WebKit probe over every cell, from the pages build-harness.sh built (base, r2, cure).
# One WebKit browser for the run, a new context per cell, both closed in a finally.
# Usage: guarded --exclusive webkit --timeout 60 -- bash webkit-run.sh [--cells a,b]
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5
W="$LANE/witness"
for p in base r2 cure; do
    [ -f "$LANE/trees/harness-$p/harness.html" ] || { echo "page $p not built" >&2; exit 2; }
done
out="${OUT:-results/webkit.json}"
cd "$W" && node probe.mjs webkit --out "$out" "$@" | tee "${out%.json}.log"
