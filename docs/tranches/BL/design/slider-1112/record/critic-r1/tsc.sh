#!/usr/bin/env bash
# tsc.sh: `npm run typecheck`'s two halves (vue-tsc on tsconfig.json, then on tsconfig.test.json)
# on each head with ports and on each cure. Each tree put back on base.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
CR=$DIR/record/critic-r1
for pair in crit-20:ports3 crit-20:cure3 crit-12:base crit-12:cure; do
  tree=${pair%%:*}; br=${pair##*:}; P=$DIR/trees/$tree
  [ -d "$P/.git" ] && [ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ] || { echo "not the tree's root: $P"; exit 1; }
  git -C "$P" checkout -q -f "$br"
  for proj in tsconfig.json tsconfig.test.json; do
    log=$CR/tsc-$tree-$br-${proj%.json}.log
    set +e
    ( cd "$P" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$proj" ) > "$log" 2>&1; code=$?
    set -e
    echo "$tree $br $proj: exit $code, $(grep -c 'error TS' "$log" || true) errors"
  done
  git -C "$P" checkout -q -f base
done
