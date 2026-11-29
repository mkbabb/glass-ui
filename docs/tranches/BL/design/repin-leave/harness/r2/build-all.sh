#!/usr/bin/env bash
# build-all.sh <tree>...: each tree's demo on reka 2.10.1 and on colour's reka 2.11.0.
# Run under the guard.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
STATUS=0
for tree in "$@"; do
  name=$(basename "$tree")
  ./build.sh "$tree" > "logs/build-$name.log" 2>&1 || { echo "$name build failed"; STATUS=1; }
  REKA_DIR=$R211 ./build.sh "$tree" > "logs/build-$name-211.log" 2>&1 || { echo "$name 211 build failed"; STATUS=1; }
  echo "$name built"
done
exit $STATUS
