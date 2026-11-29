#!/usr/bin/env bash
# build2.sh: the cure's demo again on its final sources (the Select's inert moved into its
# bound attributes), on both reka builds, and the merged tree's on reka 2.10.1.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
T=../../trees
STATUS=0
./build.sh $T/cure > logs/build-cure.log 2>&1 || { echo "cure build failed"; STATUS=1; }
REKA_DIR=$R211 ./build.sh $T/cure > logs/build-cure-211.log 2>&1 || { echo "cure 211 build failed"; STATUS=1; }
./build.sh $T/merged > logs/build-merged.log 2>&1 || { echo "merged build failed"; STATUS=1; }
echo "built"; exit $STATUS
