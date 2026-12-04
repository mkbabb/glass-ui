#!/bin/bash
# The second pass's Chromium queue: every cell on the stack and the base, at 390 and 1440.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
for spec in "st3 chromium-phone 47721" "st3 chromium-desktop 47722" "b3 chromium-phone 47723" "b3 chromium-desktop 47724"; do
    set -- $spec
    echo "$(date '+%F %T') start $1 $2"
    bash "$L/run3.sh" "$1" "$2" "$3" "$1-$2"
    echo "$(date '+%F %T') end $1 $2"
done
