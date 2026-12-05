#!/usr/bin/env bash
# chain-suites.sh: the dock unit suite on the base, the cure and the rc.5 stack (each its own
# guarded call), the src type check on the cure and the stack (light), and the keepalive test
# on the 11.1.2 cure (light).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
G=/Users/mkbabb/.claude/guard/guarded
for spec in "b20 suite-b20" "c20 suite-c20" "stk suite-stack"; do
  set -- $spec; echo "== $1"; $G --timeout 20 -- bash $L/tools/suite.sh "$1" "$2" 2>&1 | grep -v "zone leak"
done
for spec in "c20 suite-c20" "stk suite-stack"; do
  set -- $spec; echo "== tsc $1"
  $G --light --timeout 15 -- bash -c "cd $L/trees/$1 && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > $L/readings/$2.tsc-src.txt 2>&1; echo rc=\$? >> $L/readings/$2.tsc-src.txt" 2>&1 | grep -v "zone leak"
  echo "tsc-src $1: $(tail -1 $L/readings/$2.tsc-src.txt), $(grep -c 'error TS' $L/readings/$2.tsc-src.txt) errors"
done
echo "== c12"; $G --light --timeout 10 -- bash $L/tools/unit.sh c12 unit-c12 2>&1 | grep -E "Tests |rc="
echo "suites done $(date +%H:%M:%S)"
