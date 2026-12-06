#!/usr/bin/env bash
# deck.sh <b2|c2>...: slides' production deck (npig at 3cec2cb, an archive at trees/slides-<t>,
# its node_modules links to slides' own except @mkbabb/glass-ui, the tree's packed tarball,
# and @mkbabb/fourier) built with vite alone (its vue-tsc step reads glass 10.1.4's types,
# which the deck was written for), logged to readings/r2/deck-<t>.txt. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
for t in "$@"; do
  D="$L/trees/slides-$t"; O="$L/readings/r2/deck-$t.txt"
  test -d "$D" || { echo "no tree $D"; exit 2; }
  cd "$D" || exit 2
  node node_modules/vite/bin/vite.js build > "$O" 2>&1; echo "rc=$?" >> "$O"
  echo "$t: $(tail -1 "$O")"
done
