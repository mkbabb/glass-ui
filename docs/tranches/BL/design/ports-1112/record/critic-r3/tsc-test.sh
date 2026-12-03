#!/usr/bin/env bash
# tsc-test.sh <tree> <branch>: vue-tsc --noEmit on tsconfig.test.json (the second half of
# `npm run typecheck`) at <branch>; tree put back on base.
source "$(dirname "$0")/lib.sh"
P="$TREES/$1"
t "$P" checkout -q -f "$2"
set +e
( cd "$P" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json ) > "$CR/tsc-test-$1-$2.log" 2>&1; code=$?
set -e
t "$P" checkout -q -f base
echo "$1 $2: vue-tsc (tests) exit $code, $(grep -c 'error TS' "$CR/tsc-test-$1-$2.log") errors"
