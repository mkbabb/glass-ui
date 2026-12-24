#!/bin/bash
# wk.sh <build> <script>...: each script on Playwright WebKit, one short exclusive run each.
cd "$(dirname "$0")" || exit 1; B=$1; shift
for s in "$@"; do ~/.claude/guard/guarded --exclusive webkit --timeout 25 -- node "$s.mjs" --build "$B" --eng webkit > "../readings/$s-$B-webkit.txt" 2>&1; echo "$s $B exit $? $(tail -1 "../readings/$s-$B-webkit.txt") $(date +%H:%M:%S)"; done
