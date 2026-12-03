#!/usr/bin/env bash
# unit.sh <tree> <top>: every test file the rows add or change (base..<top>), one light
# guarded vitest run per way (--maxWorkers=2): red (base src with those tests), each
# only-<row> branch with its own files, and <top>.
source "$(dirname "$0")/lib.sh"
set +e +o pipefail
P="$TREES/$1"; TOP="$2"
run() {
    local log code
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$P' && node node_modules/vitest/vitest.mjs run $* --maxWorkers=2 --reporter=dot" 2>&1); code=$?
    echo "  exit $code; $(echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^\s*(Tests|Test Files) ' | tr -s ' ' | tr '\n' ';')"
    [ "$code" -ne 0 ] && echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^ FAIL | REFUSED|×' | sort -u | head -40 | sed 's/^/      /'
}
tests=$(t "$P" diff --name-only base "$TOP" -- tests | tr '\n' ' ')
echo "== $1: $tests"
t "$P" checkout -q -f base; t "$P" clean -qfd -e node_modules -e .vite-cache
for tf in $tests; do mkdir -p "$P/$(dirname "$tf")"; t "$P" show "$TOP:$tf" > "$P/$tf"; done
echo " red (base src + the rows' tests):"; run $tests
t "$P" checkout -q -f base; t "$P" clean -qfd -e node_modules -e .vite-cache
for b in only-52a only-52b only-146; do
    own=$(t "$P" diff --name-only base "$b" -- tests | tr '\n' ' ')
    t "$P" checkout -q -f "$b"; echo " $b ($own):"; run $own
done
t "$P" checkout -q -f "$TOP"; echo " $TOP:"; run $tests
t "$P" checkout -q -f base
