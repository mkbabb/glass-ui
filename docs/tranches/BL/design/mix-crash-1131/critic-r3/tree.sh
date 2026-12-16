#!/usr/bin/env bash
# tree.sh: the round-3 critic's one tree, trees/c3, its own git root, no stage and no commit.
# v11.3.0 as a `git archive` without docs/; node_modules a symlink to the main checkout's.
# The main checkout is read with git -C and git archive only. Then the row is checked and
# applied to the tree's working files with `git apply` (no --index, nothing staged).
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c3
L=$D/critic-r3/logs
ROW=$D/rows/01-dock-edge-mix-warning.patch
mkdir -p "$T" "$L"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
stamp() { echo "$(date '+%F %T') $*" | tee -a "$L/runs.log"; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b base
  printf '%s\n' /node_modules '/dist*' /crit.config.ts /test-results /.cache /tests-visual/crit/ >> "$T/.git/info/exclude"
  git -C "$G" archive v11.3.0 -- . ':(exclude)docs' | tar -x -C "$T"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
want=$(git -C "$G" ls-tree -r --name-only v11.3.0 | grep -vc '^docs/')
have=$(cd "$T" && git -C "$T" ls-files --others --exclude-standard | wc -l | tr -d ' ')
stamp "tree $T: tag files without docs $want, untracked files seen by git $have"
# The blobs the row's index lines name must be v11.3.0's two files.
for f in CHANGELOG.md src/components/dock/README.md; do
  echo "$f tag $(git -C "$G" rev-parse --short=7 "v11.3.0:$f") tree $(git -C "$T" hash-object "$f" | cut -c1-7)"
done | tee -a "$L/runs.log"
grep -E '^index ' "$ROW" | tee -a "$L/runs.log"
shasum -a 256 "$ROW" | tee -a "$L/runs.log"
wc -c < "$ROW" | tee -a "$L/runs.log"
git -C "$T" mailinfo /dev/null /dev/null < "$ROW" | tee "$L/mailinfo.txt"
if git -C "$T" diff --quiet --no-index /dev/null /dev/null 2>/dev/null; then :; fi
if [ "${APPLY:-0}" = 1 ]; then
  git -C "$T" apply --check "$ROW" && stamp "row apply --check rc=0"
  git -C "$T" apply "$ROW" && stamp "row applied to working files"
fi
