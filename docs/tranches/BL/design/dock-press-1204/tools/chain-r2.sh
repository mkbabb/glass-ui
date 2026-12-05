#!/usr/bin/env bash
# chain-r2.sh: round 2's runs, one guarded call at a time: the page built in each tree, the
# WebKit reads first (the lock is contended), then Chromium, on 11.2.0 (r2) and 11.1.2
# (r2short); Chromium's short set over rc.5's stack; the dock suite and src type check on the
# cure and the stack; the keepalive file on the 11.1.2 cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
G=/Users/mkbabb/.claude/guard/guarded
q() { grep -v "zone leak"; }
echo "== build $(date +%H:%M:%S)"
$G --timeout 20 -- bash -c "set -e; for t in b20 c20 b12 c12 stk; do bash $L/tools/slim/build.sh $L/trees/\$t; done" 2>&1 | q | tail -6
wk() { echo "== webkit $1 $2 $(date +%H:%M:%S)"; $G --exclusive webkit --timeout 25 -- bash $L/tools/engine.sh webkit "$1" "$2" 2>&1 | q | tail -3; }
cr() { echo "== chromium $1 $2 $(date +%H:%M:%S)"; $G --timeout 25 -- bash $L/tools/engine.sh chromium "$1" "$2" 2>&1 | q | tail -3; }
wk b20,c20 r2
cr b20,c20 r2
wk b12,c12 r2short
cr b12,c12 r2short
cr stk r2short
for spec in "c20 r2-suite-c20" "stk r2-suite-stk"; do
  set -- $spec; echo "== suite $1 $(date +%H:%M:%S)"; $G --timeout 20 -- bash $L/tools/suite.sh "$1" "$2" tsc 2>&1 | q
done
echo "== unit c12 $(date +%H:%M:%S)"; $G --light --timeout 10 -- bash $L/tools/unit.sh c12 r2-unit-c12 2>&1 | grep -E "Tests |rc="
echo "chain done $(date +%H:%M:%S)"
