#!/usr/bin/env bash
# witness-run.sh <chromium|webkit> [labels]: the witness on each label's built demo, one
# browser per label, in turn. Writes <engine>-<label>.json and .log to $W (readings/w2 by
# default). Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
E="$1"; shift
W="${W:-$L/readings/w2}"
for label in ${@:-base cure}; do
  node "$L/proof/witness.mjs" "$E" "$label" "$W/$E-$label.json" > "$W/$E-$label.log" 2>&1
  echo "$E $label rc=$?: $(tail -1 "$W/$E-$label.log")"
done
