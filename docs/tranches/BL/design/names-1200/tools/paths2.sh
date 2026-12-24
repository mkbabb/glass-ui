#!/usr/bin/env bash
# paths2.sh: round 2's gate on paths-1200 with this cure over it, started once round2.sh has ended.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; cd "$S" || exit 1; G=~/.claude/guard/guarded
until grep -qE 'ALLDONE|exit [1-9][0-9]* build' readings/.round2.log; do sleep 10; done
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; }
bash tools/onpaths.sh > readings/.onpaths.log 2>&1 || { echo FAILED >> readings/.onpaths.log; exit 1; }
bash tools/paths.sh
clear; bash tools/paths-webkit.sh
