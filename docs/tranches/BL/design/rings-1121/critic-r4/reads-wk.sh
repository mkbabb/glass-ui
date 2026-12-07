#!/usr/bin/env bash
# reads-wk.sh: the critic's WebKit reads in one hold of the WebKit lock: motion on (dlg, txt, tw), Reduce
# Motion (tw), then the third builds (dlg2 with the destructive primary, and dps). Queued again at the time
# logged below, after the first wait (07:47-08:05) was stopped to fold the third builds in.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L/critic-r4" || exit 1
echo "$(date +%T) webkit queued"
$G --exclusive webkit --timeout 30 -- bash -c "node probe.mjs webkit readings/webkit.json light,dark 0 dlg,txt,tw && node probe.mjs webkit readings/webkit-reduced.json light,dark 1 tw && SUF=c node probe.mjs webkit readings/webkit-2.json light,dark 0 dlg2,dps" 2>&1 | grep -v ARMED | tail -8
echo "$(date +%T) webkit rc=${PIPESTATUS[0]}"
