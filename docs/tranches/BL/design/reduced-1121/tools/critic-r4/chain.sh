#!/usr/bin/env bash
# critic-r4/chain.sh <engine>: probe-k4 (c3-strip and c4-fhdr with a bare-ground clip, c5-own, c3-overlap), then the lane's
# view-transition cells (probe-lane.mjs), on crit4-base and crit4-cure, light and dark, both motions. Each probe one guarded
# browser run, WebKit's under --exclusive webkit, one at a time. Readings in readings/critic-r4/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/critic-r4; K=$L/tools/critic-r4; E=${1:-chromium}
X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
T=crit4-base,crit4-cure
echo "$(date '+%F %T') $E k4"
$G ${X[@]+"${X[@]}"} --timeout 20 -- node "$K/probe-k4.mjs" "$E" "$R/k4-$E.json" "$T" c3-strip,c4-fhdr,c5-own,c3-overlap light,dark reduce,no-preference > "$R/k4-$E.log" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') $E lane"
$G ${X[@]+"${X[@]}"} --timeout 20 -- node "$K/probe-lane.mjs" "$E" "$R/lane-$E.json" "$T" c2-kf,c2-named,c2-route,c-vtd,vt-rerank,vt-zoom,vt-cb,route-bare light,dark reduce,no-preference > "$R/lane-$E.log" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') $E done"
