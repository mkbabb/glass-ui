#!/usr/bin/env bash
# tree.sh: the critic's one tree, trees/c1, its own git root, no stage and no commit.
# v11.3.0 as a `git archive` without docs/; node_modules a symlink to the main checkout's.
# The main checkout is read with git -C and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c1
L=$D/critic-r1/logs
mkdir -p "$T" "$L"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b base
  printf '%s\n' /node_modules '/dist*' /crit.config.ts /crit.vitest.config.ts /test-results /.cache \
    /tests-visual/crit/ >> "$T/.git/info/exclude"
  git -C "$G" archive v11.3.0 -- . ':(exclude)docs' | tar -x -C "$T"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
want=$(git -C "$G" ls-tree -r --name-only v11.3.0 | grep -vc '^docs/')
have=$(cd "$T" && find . -path ./.git -prune -o -path ./node_modules -prune -o -type f -print | grep -vc '^\./\(dist\|\.cache\|tests-visual/crit/\|crit\.\)' || true)
echo "$(date '+%F %T') tree $T: tag files without docs $want, tree files $have"
