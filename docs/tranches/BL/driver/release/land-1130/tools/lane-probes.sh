#!/usr/bin/env bash
# lane-probes.sh: the two lanes' own browser probes on the head. The API lane's plateLive, plateOff
# and shrink cells (tools/api-probe.mjs over trees/wk/w-head) and T-17's Constellation probe
# (design/t17-1130/tools/r3/l1/probe.cjs over the head's built dist), light and dark, with and
# without Reduce Motion, in Chromium one guarded run each, then in WebKit under one lock.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
L1=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/tools/r3/l1/probe.cjs
DIST=/Users/mkbabb/Programming/.glass-release-1130/dist
O=${1:-$R/readings/probes}
G=$HOME/.claude/guard/guarded
mkdir -p "$O"
bash "$R/tools/api-build.sh" > "$O/api-build.txt" 2>&1 || { echo "build failed"; exit 1; }
cd "$R/tools"
export LABELS=head
for mode in light light-rm dark dark-rm; do
    case $mode in light) e="" ;; light-rm) e="RM=1" ;; dark) e="SCHEME=dark" ;; dark-rm) e="SCHEME=dark RM=1" ;; esac
    env $e "$G" --timeout 20 -- node api-probe.mjs chromium "$O/api-chromium-$mode.json" plateLive,plateOff,shrink > "$O/api-chromium-$mode.log" 2>&1
    echo "$(date +%T) api chromium $mode exit $?"
done
"$G" --timeout 20 -- node "$L1" chromium "$O/l1-chromium.json" "head=$DIST" > "$O/l1-chromium.log" 2>&1
echo "$(date +%T) l1 chromium exit $?"
"$G" --exclusive webkit --timeout 60 -- bash -c '
    set -u
    cd "$1/tools"
    for mode in light light-rm dark dark-rm; do
        case $mode in light) e="" ;; light-rm) e="RM=1" ;; dark) e="SCHEME=dark" ;; dark-rm) e="SCHEME=dark RM=1" ;; esac
        env $e LABELS=head node api-probe.mjs webkit "$2/api-webkit-$mode.json" plateLive,plateOff,shrink > "$2/api-webkit-$mode.log" 2>&1
        echo "$(date +%T) api webkit $mode exit $?"
    done
    node "$3" webkit "$2/l1-webkit.json" "head=$4" > "$2/l1-webkit.log" 2>&1
    echo "$(date +%T) l1 webkit exit $?"
' _ "$R" "$O" "$L1" "$DIST"
echo "$(date +%T) webkit block exit $?"
