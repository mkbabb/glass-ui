#!/usr/bin/env bash
# build-all.sh: the critic's four demo builds (base and cure, on reka 2.10.1 and on colour's 2.11.0).
set -uo pipefail
cd "$(dirname "$0")"
T=../trees
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
STATUS=0
for tree in critic-base critic-cure; do
  ./build.sh $T/$tree > logs/build-$tree.log 2>&1 || { echo "$tree build failed"; STATUS=1; }
  REKA_DIR=$R211 ./build.sh $T/$tree > logs/build-$tree-211.log 2>&1 || { echo "$tree 211 build failed"; STATUS=1; }
done
exit $STATUS
