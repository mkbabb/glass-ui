#!/usr/bin/env bash
# Round 2: copies @mkbabb/fourier's source at a fourier-analysis ref into trees/r2-fourier-<ref> (read-only: git show
# and ls-tree only), with its ".js" import specifiers written ".ts" so Node runs it with its built-in type stripping.
# bash tools/r2/fourier-pkg.sh [ref]   (default f62g)
set -euo pipefail
REF=${1:-f62g}
F=/Users/mkbabb/Programming/fourier-analysis
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12
OUT=$D/trees/r2-fourier-$REF
test -d "$F"
test ! -e "$OUT"
mkdir -p "$OUT"
for f in $(git -C "$F" ls-tree --name-only "$REF" packages/fourier/src/); do
  case "$f" in *.ts) git -C "$F" show "$REF:$f" | sed -E 's/from "(\.\/[a-z]+)\.js"/from "\1.ts"/' > "$OUT/$(basename "$f")";; esac
done
git -C "$F" log -1 --format='%h %cd' "$REF" > "$OUT/REF"
echo "$OUT"
