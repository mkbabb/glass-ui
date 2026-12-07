#!/usr/bin/env bash
# menu-rest.sh: the WebKit menu cells the first run left unread (it was stopped at 09:13 after
# its browser wedged): dark 390, both Reduce Motion contexts, and light 390's re-aimed press on
# the popover seat, r2 and head. Launch:
#   guarded --exclusive webkit --timeout 30 -- python3 seatlock.py bash menu-rest.sh
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
O=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r3
cd "$T" || exit 1
echo "$(date '+%H:%M:%S') start menu-webkit-rest"
env TREES=r2,head CTXS=dark-390-full,light-1440-reduce,dark-390-reduce node r3/menupress.mjs webkit "$O/menu-webkit-rest.json" > "$O/menu-webkit-rest.log" 2>&1
echo "$(date '+%H:%M:%S') end menu-webkit-rest rc $?"
env TREES=head CTXS=light-390-full TRIGS=popover node r3/menupress.mjs webkit "$O/menu-webkit-rest2.json" > "$O/menu-webkit-rest2.log" 2>&1
echo "$(date '+%H:%M:%S') end menu-webkit-rest2 rc $?"
