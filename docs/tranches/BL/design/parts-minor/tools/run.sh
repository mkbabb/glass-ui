#!/bin/bash
# run.sh <build> <script>...: each witness on Chromium, one guarded run after another.
cd "$(dirname "$0")/../witness" || exit 1; B=$1; shift
for s in "$@"; do ~/.claude/guard/guarded --timeout 25 -- node "$s.mjs" --build "$B" > "../readings/$s-$B-chromium.txt" 2>&1; echo "$(tail -1 "../readings/$s-$B-chromium.txt") $(date +%H:%M:%S)"; done
