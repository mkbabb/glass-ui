#!/usr/bin/env bash
# unit-r3.sh <branch> <label> <mode> <file-or-dir>...: build round 3, copied from the round-2
# critic's unit-c2.sh. Checks <branch> out in trees/r3 and runs vitest there into logs/units-<label>.log.
#   mode "each": one `guarded --light` run per file (a single unit file is a light run).
#   mode "suite": one guarded run of every path given, two workers.
# One line per file or run: the pass and fail counts, and the failing cases' names.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../../trees/r3" && pwd)"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
B="$1"; LABEL="$2"; MODE="$3"; shift 3
git -C "$T" checkout -q -f "$B" || exit 2
OUT="$HERE/logs/units-$LABEL.log"; : > "$OUT"
echo "branch $B @ $(git -C "$T" rev-parse --short HEAD)" >> "$OUT"
summarize() {
  local res="$1" code="$2" what="$3"
  local sum; sum=$(echo "$res" | grep -E '^\s+(Test Files|Tests) ' | sed 's/^ *//' | tr '\n' ';')
  [ -z "$sum" ] && sum="$(echo "$res" | grep -m2 -E 'Error|REFUSED|failed' | tr '\n' ' ' | cut -c1-200)"
  echo "$what: exit $code; $sum" >> "$OUT"
  echo "$res" | grep -E '^ *(×|✗) |FAIL ' | sed 's/^ */    /' | head -12 >> "$OUT"
}
if [ "$MODE" = each ]; then
  for f in "$@"; do
    if [ ! -e "$T/$f" ]; then echo "$f: absent" >> "$OUT"; continue; fi
    res=$(cd "$T" && ~/.claude/guard/guarded --light --timeout 8 -- node node_modules/vitest/vitest.mjs run --maxWorkers=1 --reporter=dot "$f" 2>&1); code=$?
    summarize "$res" "$code" "$f"
  done
else
  res=$(cd "$T" && ~/.claude/guard/guarded --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=dot "$@" 2>&1); code=$?
  summarize "$res" "$code" "suite ($*)"
fi
git -C "$T" checkout -q -f base
cat "$OUT"
