#!/usr/bin/env bash
# r4/reads.sh: round 4's reads, one guarded run at a time. Chromium first: the round 4 cells with a fine
# and a coarse pointer. Then WebKit, in one hold of the WebKit lock: the round 4 cells (light and dark,
# motion on), then Home Assistant's tiles under Reduce Motion with glass's reduced gate paired with
# `:host` (r3 probe, `R3_PAIR=1`). The first launch (06:57) queued WebKit first; it was stopped at 07:03
# while another lane held the lock, so that Chromium could run without two browser runs at once.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L" || exit 1
R=readings/r4
echo "$(date +%T) chromium"
$G --timeout 20 -- node tools/r4/probe.mjs chromium $R/chromium.json light,dark 0 q,qc,ha 2>&1 | grep -v ARMED | tail -2
echo "$(date +%T) webkit"
$G --exclusive webkit --timeout 20 -- bash -c "cd '$L' && node tools/r4/probe.mjs webkit $R/webkit.json light,dark 0 q,ha && R3_PAIR=1 node tools/r3/probe.mjs webkit $R/webkit-reduced-pair.json light,dark 1 ha" 2>&1 | grep -v ARMED | tail -3
echo "$(date +%T) done"
