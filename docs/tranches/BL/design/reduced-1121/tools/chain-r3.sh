#!/usr/bin/env bash
# chain-r3.sh: row 06 read again on the final tree (its rule moved onto the controls' own clocks), with the
# no-resurrection cell, in Chromium then WebKit (under the machine's WebKit lock), base against cure2.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r3
CELLS=pair,toggle,toggle-still,menurow,specular,dock-vs
cd "$L/tools" || exit 1
echo "$(date '+%F %T') chromium queued"
$G --timeout 20 -- node probe.mjs chromium "$R/chromium.json" base,cure2 "$CELLS" light,dark reduce,no-preference > "$R/chromium.log" 2>&1
echo "$(date '+%F %T') chromium rc=$?"
echo "$(date '+%F %T') webkit queued"
$G --exclusive webkit --timeout 20 -- node probe.mjs webkit "$R/webkit.json" base,cure2 "$CELLS" light,dark reduce,no-preference > "$R/webkit.log" 2>&1
echo "$(date '+%F %T') webkit rc=$?"
