#!/usr/bin/env bash
# unit1.sh <branch> <label> <file>...: critic round 2. Checks <branch> out in trees/crit2
# and runs each test file alone, one guarded --light run per file (the disk gate refuses
# heavy runs), into logs/units-<label>.log. One line per file: pass and fail counts.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../../trees/crit2" && pwd)"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
B="$1"; LABEL="$2"; shift 2
git -C "$T" checkout -q -f "$B" || exit 2
OUT="$HERE/logs/units-$LABEL.log"; : > "$OUT"
echo "branch $B @ $(git -C "$T" rev-parse --short HEAD)" >> "$OUT"
for f in "$@"; do
  if [ ! -f "$T/$f" ]; then echo "$f: absent" >> "$OUT"; continue; fi
  res=$(cd "$T" && ~/.claude/guard/guarded --light --timeout 8 -- node node_modules/vitest/vitest.mjs run --maxWorkers=1 --reporter=dot "$f" 2>&1)
  code=$?
  sum=$(echo "$res" | grep -E '^\s+Tests ' | tail -1 | sed 's/^ *//')
  fails=$(echo "$res" | grep -E '^ *(×|FAIL|✗)' | grep -v 'FAIL  ' | head -6 | sed 's/^ */    /')
  [ -z "$sum" ] && sum="$(echo "$res" | grep -m2 -E 'Error|REFUSED|failed' | tr '\n' ' ' | cut -c1-200)"
  echo "$f: exit $code; $sum" >> "$OUT"
  [ -n "$fails" ] && echo "$fails" >> "$OUT"
done
git -C "$T" checkout -q -f base
cat "$OUT"
