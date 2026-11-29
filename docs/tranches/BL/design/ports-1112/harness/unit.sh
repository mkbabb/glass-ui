#!/usr/bin/env bash
# unit.sh <ref> <label> <test-file>...: checks <ref> out in trees/head, then runs each unit
# file in its own light guarded run, one after another; one line a file into
# record/unit/<label>.txt. A ref may be "<branch>+tests-of:<branch2>" to run branch2's
# test files over <branch>'s source (the RED read of a new test on the base).
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
TREE="${TREE:-$HERE/trees/head}"
REF="$1"; LABEL="$2"; shift 2
OUT="$HERE/record/unit/$LABEL.txt"
cd "$TREE"
git checkout -q -f "${REF%%+*}" || exit 2
if [[ "$REF" == *"+tests-of:"* ]]; then git checkout -q "${REF##*+tests-of:}" -- tests; fi
: > "$OUT"
echo "ref $REF @ $(git rev-parse --short HEAD)" >> "$OUT"
for f in "$@"; do
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$TREE' && node node_modules/vitest/vitest.mjs run '$f' --maxWorkers=2 --reporter=dot" 2>&1)
    code=$?
    summary=$(echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^\s*Tests ' | tail -1 | tr -s ' ')
    echo "$f: exit $code;$summary" >> "$OUT"
    [ $code -ne 0 ] && echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E 'FAIL|AssertionError|Error:|expected|REFUSED|refused' | head -8 | sed 's/^/    /' >> "$OUT"
done
git checkout -q -f . 2>/dev/null; git reset -q --hard; git checkout -q -f master
cat "$OUT"
