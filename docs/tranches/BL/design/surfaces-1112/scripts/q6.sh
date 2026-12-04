#!/bin/bash
# q6.sh: the WebKit runs left after qwk4's two at 390, focus cells first: the stack's focus cells
# (the host's own opener focus among them) and its fling cell again, the base's focus cells, then
# every cell at 1440 on the stack and the base. One run at a time behind the WebKit lock.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
for spec in "st3 webkit-phone 47743 st3-webkit-phone-q6 r3 focus|a fling to 0 the host refuses" \
            "b3 webkit-phone 47744 b3-webkit-phone-q6 r3 focus" \
            "st3 webkit-desktop 47713 st3-webkit-desktop" \
            "b3 webkit-desktop 47714 b3-webkit-desktop"; do
    set -- $spec
    tree=$1; project=$2; port=$3; tag=$4; shift 4
    echo "$(date '+%F %T') start $tree $project ${*:-all}"
    bash "$L/run3.sh" "$tree" "$project" "$port" "$tag" "$*"
    echo "$(date '+%F %T') end $tree $project"
done
