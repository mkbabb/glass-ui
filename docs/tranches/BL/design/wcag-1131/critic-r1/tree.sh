#!/usr/bin/env bash
# The critic's one tree, trees/c1: v11.3.0 without docs/ from git archive, its own git root
# (index only, no commit), node_modules a symlink to the main checkout's.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/trees/c1
mkdir -p "$T"
[ -d "$T" ] || exit 1
if [ ! -d "$T/.git" ]; then
  git -C "$G" archive v11.3.0 -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" init -q -b c1
  printf '%s\n' /node_modules '/dist-*' /crit.config.ts /test-results /.cache /tests-visual/crit >> "$T/.git/info/exclude"
  git -C "$T" add -A
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
for d in src tests tests-visual; do
  a=$(git -C "$T" write-tree --prefix="$d/" 2>/dev/null || true)
  b=$(git -C "$G" rev-parse "v11.3.0:$d")
  [ "$a" = "$b" ] && echo "$d: tree hash equal ($b)" || echo "$d: DIFFERS ($a vs $b)"
done
