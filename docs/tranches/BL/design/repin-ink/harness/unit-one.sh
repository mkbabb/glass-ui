#!/usr/bin/env bash
# unit-one.sh <tree> <label> <test-file>...: each unit file in its own light guarded run,
# one after another; one line a file into record/unit/<label>.txt.
set -uo pipefail
TREE="$(cd "$1"; pwd)"; LABEL="$2"; shift 2
OUT="${UNIT_DIR:-$(cd "$(dirname "$0")/.." && pwd)/record/unit}/$LABEL.txt"
: > "$OUT"
for f in "$@"; do
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$TREE' && node node_modules/vitest/vitest.mjs run '$f' --maxWorkers=2 --reporter=dot" 2>&1)
    code=$?
    summary=$(echo "$log" | grep -E '^\s*Tests ' | tail -1 | sed 's/\x1b\[[0-9;]*m//g' | tr -s ' ')
    echo "$f: exit $code;$summary" >> "$OUT"
    [ $code -ne 0 ] && echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E 'FAIL|AssertionError|Error:|expected' | head -8 | sed 's/^/    /' >> "$OUT"
done
cat "$OUT"
