#!/bin/bash
# q5.sh: after the WebKit queue (qwk4) ends, the focus cells with the host's own opener focus,
# on the stack and the base in both engines at 390, and the stack's WebKit fling cell again.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
for i in $(seq 1 150); do
    grep -q "end b3 webkit-desktop" "$L/readings/r3/qwk4.out" && break
    sleep 20
done
grep -q "end b3 webkit-desktop" "$L/readings/r3/qwk4.out" || { echo "$(date '+%F %T') qwk4 did not end; nothing run"; exit 1; }
for spec in "st3 chromium-phone 47741 r3 focus" "b3 chromium-phone 47742 r3 focus" \
            "st3 webkit-phone 47743 r3 focus|a fling to 0 the host refuses" "b3 webkit-phone 47744 r3 focus"; do
    set -- $spec
    tree=$1; project=$2; port=$3; shift 3
    echo "$(date '+%F %T') start $tree $project ($*)"
    bash "$L/run3.sh" "$tree" "$project" "$port" "$tree-$project-q5" "$*"
    echo "$(date '+%F %T') end $tree $project"
done
