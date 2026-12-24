#!/bin/bash
# all.sh <eng> <build:script>...: several witnesses under one guarded run, one browser after another.
cd "$(dirname "$0")" || exit 1; E=$1; shift
for j in "$@"; do b=${j%%:*}; s=${j##*:}; node "$s.mjs" --build "$b" --eng "$E" > "../readings/$s-$b-$E.txt" 2>&1; echo "$j $(tail -1 "../readings/$s-$b-$E.txt") $(date +%H:%M:%S)"; done
