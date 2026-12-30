#!/bin/bash
# webkit.sh <probe>:<label> ...: witnesses in Playwright WebKit, one browser each, under one hold of the lock.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200 || exit 2
for a in "$@"; do p=${a%%:*}; l=${a##*:}; node "tools/$p.mjs" --label "$l" --engine webkit > "readings/$l-webkit.log" 2>&1; echo "$(date +%T) $(tail -1 "readings/$l-webkit.log")"; done
