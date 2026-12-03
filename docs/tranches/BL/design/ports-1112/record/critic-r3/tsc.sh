#!/usr/bin/env bash
# tsc.sh <tree> <branch>: vue-tsc --noEmit on the src project at <branch>, tree put back on base.
source "$(dirname "$0")/lib.sh"
P="$TREES/$1"
t "$P" checkout -q -f "$2"
set +e
( cd "$P" && ls tsconfig*.json >/dev/null && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json ) > "$CR/tsc-$1-$2.log" 2>&1; code=$?
set -e
t "$P" checkout -q -f base
echo "$1 $2: vue-tsc exit $code, $(grep -c 'error TS' "$CR/tsc-$1-$2.log") errors"
