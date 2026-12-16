#!/usr/bin/env bash
# site-moves.sh: per site, at the ref it ships from (git grep, no checkout), the source lines
# carrying a Tailwind transition utility that can move something (`transition`,
# `transition-all`, `transition-transform`, or an arbitrary list naming transform, translate,
# scale or rotate), on a clock that is not a glass spring clock, with no motion-reduce or
# motion-safe variant on the line. A utility sits in a cascade layer, which glass's
# reduced-motion layer set to zero on 11.3.0; from 11.4.0 each keeps its own clock under
# Reduce Motion. Writes readings/sites/moves-<name>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
one() { # name repo ref
  local out="$L/readings/sites/moves-$1.txt"
  git -C "$2" grep -n -I -E 'transition' "$3" -- '*.vue' '*.tsx' '*.ts' '*.html' ':!**/node_modules/**' ':!docs/**' ':!**/dist/**' ':!**/*.test.*' ':!**/*.spec.*' ':!**/tests/**' ':!**/test/**' ':!**/e2e/**' ':!**/bench/**' 2>/dev/null \
    | grep -E '(^|[[:space:]"'"'"'`:])transition(-all|-transform|-\[[^]]*(transform|translate|scale|rotate)[^]]*\])?([[:space:]"'"'"'`]|$)' \
    | grep -E '(class(Name)?[[:space:]]*[=:]|:class|cn\(|clsx\(|[[:space:]"'"'"'`](duration|ease|delay)-[^[:space:]"'"'"'`]+)' \
    | grep -v -E '^[^:]+:[0-9]+:[[:space:]]*(//|\*|/\*)' \
    | grep -v -E 'duration-\(--spring-[a-z]+-(duration|exit-duration)\)' \
    | grep -v -E 'motion-reduce:|motion-safe:' | sed "s#^$3:##" | cut -c1-220 > "$out"
  echo "$1 @ $3 ($(git -C "$2" rev-parse --short "$3")): $(wc -l < "$out" | tr -d ' ') lines in $(cut -d: -f1 "$out" | sort -u | wc -l | tr -d ' ') files"
}
one atlas /Users/mkbabb/Programming/atlas u/lv-atlas
one sci-report /Users/mkbabb/Programming/sci-report origin/master
one value.js /Users/mkbabb/Programming/value.js origin/master
one keyframes.js /Users/mkbabb/Programming/keyframes.js origin/master
one fourier /Users/mkbabb/Programming/fourier-analysis origin/master
one daraksha /Users/mkbabb/Programming/daraksha origin/master
one gaggle /Users/mkbabb/Programming/gaggle site-r-w6
one hassio /Users/mkbabb/Programming/hassio-config master
one invitation /Users/mkbabb/Programming/wedding r-1209
