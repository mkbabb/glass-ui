#!/bin/bash
# cure.sh: the overlay contract and the tree cells on the whole lane, whose sheets take side="end".
# app12 is app with that one word changed. Then row 0's own runs, one at a time.
set -e; cd "$(dirname "$0")"; L=../readings; G=~/.claude/guard/guarded
mkdir -p app12; cp app/app.css app12/; sed '/SheetContent/s/"right"/"end"/g' app/main.ts > app12/main.ts
./build.sh over12 - app12 > /dev/null 2>&1; ./build.sh tree12 - tree-app > /dev/null 2>&1
set +e
run() { local out=$1; shift; "$@" > "$out" 2>&1; echo "exit $?" >> "$out"; }
run $L/over12-contract-chromium.txt ./run.sh over12 chromium
run $L/over12-tree-chromium.txt $G --timeout 12 -- node tree.mjs chromium --build=tree12
run $L/row0-contract-chromium.txt ./run.sh over0 chromium
run $L/row0-tree-cure-webkit.txt $G --exclusive webkit --timeout 12 -- node tree.mjs webkit --build=tree0
run $L/over12-tree-webkit.txt $G --exclusive webkit --timeout 12 -- node tree.mjs webkit --build=tree12
run $L/row0-tree-base-webkit.txt $G --exclusive webkit --timeout 25 -- node tree.mjs webkit --build=treebase
run $L/over12-contract-webkit.txt ./run.sh over12 webkit
run $L/row0-contract-webkit.txt ./run.sh over0 webkit
