#!/bin/bash
# wk-r4.sh <label>: round 4's inks in Playwright WebKit: every row on every host, the fields, and in dark the Buttons too. A fresh browser for each theme.
#   ~/.claude/guard/guarded --exclusive webkit --timeout 10 -- bash wk-r4.sh cure
cd "$(dirname "$0")" || exit 1; R=../readings; ROWS="hostmenu,hostmenu&solid=1,hostmenu&cur=1,hostselect,hostcmds,hostcmdsheet,hostpalette,hostfields"
env THEMES=dark WIDTHS=1440 SCENES="$ROWS,hosts" TAG=-dark node hosts.mjs "$1" webkit > "$R/wk-hosts-$1-dark.log" 2>&1; echo "$(date +%T) dark exit $? $(tail -1 "$R/wk-hosts-$1-dark.log")"
env THEMES=light WIDTHS=1440 SCENES="$ROWS" TAG=-light node hosts.mjs "$1" webkit > "$R/wk-hosts-$1-light.log" 2>&1; echo "$(date +%T) light exit $? $(tail -1 "$R/wk-hosts-$1-light.log")"
