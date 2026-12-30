#!/bin/bash
# row0.sh: the tree cells and the contract cells on row 0, then WebKit, one run at a time.
cd "$(dirname "$0")"; L=../readings; G=~/.claude/guard/guarded
run() { "$@" 2>&1 | grep -v WARNING; }
./build.sh treebase base tree-app >/dev/null 2>&1; ./build.sh tree0 row0 tree-app > /dev/null 2>&1
run $G --timeout 12 -- node tree.mjs chromium --build=treebase > $L/row0-tree-base-chromium.txt
run $G --timeout 12 -- node tree.mjs chromium --build=tree0 > $L/row0-tree-cure-chromium.txt
run $G --exclusive webkit --timeout 12 -- node tree.mjs webkit --build=treebase > $L/row0-tree-base-webkit.txt
run $G --exclusive webkit --timeout 12 -- node tree.mjs webkit --build=tree0 > $L/row0-tree-cure-webkit.txt
run ./run.sh over0 chromium > $L/row0-contract-chromium.txt
for g in "box ·" "host ·" "top ·|focus ·" "z ·|name ·|edge ·|gap ·"; do run ./run.sh over0 webkit "--only=$g" ; done > $L/row0-contract-webkit.txt
echo done >> $L/row0-contract-webkit.txt
