#!/usr/bin/env bash
# chain.sh <engine> (round 4): the strip, fourier's header and the overlap (probe-c4.mjs), then the lane's
# view-transition cells (probe-lane.mjs), on crit3-base and crit3-cure, light and dark, both motions. Each probe one
# guarded browser run, WebKit's under --exclusive webkit, one at a time. Readings in readings/r4/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r4; E=${1:-chromium}
X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
T=crit3-base,crit3-cure
echo "$(date '+%F %T') $E c4"
$G ${X[@]+"${X[@]}"} --timeout 20 -- node "$L/tools/r4/probe-c4.mjs" "$E" "$R/c4-$E.json" "$T" c3-strip,c4-fhdr,c3-overlap light,dark reduce,no-preference > "$R/c4-$E.log" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') $E lane"
$G ${X[@]+"${X[@]}"} --timeout 20 -- node "$L/tools/r4/probe-lane.mjs" "$E" "$R/lane-$E.json" "$T" c2-kf,c2-named,c2-route,c-vtd,vt-rerank,vt-zoom,vt-cb,route-bare light,dark reduce,no-preference > "$R/lane-$E.log" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') $E done"
