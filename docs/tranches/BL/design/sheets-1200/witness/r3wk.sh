#!/bin/bash
# r3wk.sh: round 3's WebKit runs, each its own short hold of the lock.
cd "$(dirname "$0")"; G="$HOME/.claude/guard/guarded --exclusive webkit"; L=../readings; b=${1:-r4}
run() { local out=$1; shift; "$@" > "$out" 2>&1; echo "exit $?" >> "$out"; }
run $L/round3-$b-webkit.txt $G --timeout 40 -- node round3.mjs webkit --build=$b
run $L/over12-tree-webkit-r3.txt $G --timeout 15 -- node ../witness-overlay/tree.mjs webkit --build=tree12
run $L/round2-$b-webkit.txt $G --timeout 30 -- node round2.mjs webkit --build=$b
run $L/sheet-$b-webkit.txt $G --timeout 30 -- node sheet.mjs webkit --build=$b
