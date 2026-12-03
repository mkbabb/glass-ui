#!/usr/bin/env bash
# tsc.sh <tree> <branch> <out-name>: vue-tsc on src (the package's iter-check project).
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/$1"
t "$P" checkout -q -f "$2"
trap 't "$P" checkout -q -f base' EXIT
cd "$P" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit --project tsconfig.src.json > "$HERE/$3.log" 2>&1 && echo "$3: 0 errors" || echo "$3: errors $(grep -c 'error TS' "$HERE/$3.log")"
