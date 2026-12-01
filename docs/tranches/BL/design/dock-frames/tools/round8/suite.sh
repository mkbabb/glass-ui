#!/usr/bin/env bash
# suite.sh <tree>...: the whole vitest suite (happy-dom, --maxWorkers=2) on each tree, one guarded run a
# tree, in turn; each run's output in readings/suite-<tree>.txt with its exit code on the last line.
# Each cd is chained, so a missing tree runs nothing.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
export GIT_CEILING_DIRECTORIES="$REC/trees"
for t in "$@"; do
  OUT="$HERE/readings/suite-$t.txt"
  [ -d "$REC/trees/$t/src" ] || { echo "no tree $t"; continue; }
  ( cd "$REC/trees/$t" && "$HOME/.claude/guard/guarded" --timeout 25 -- \
      node node_modules/vitest/vitest.mjs run --maxWorkers=2 ) > "$OUT" 2>&1
  echo "exit $?" >> "$OUT"
  grep -E '^ (Test Files|Tests) ' "$OUT" | sed "s/^/$t: /"
done
