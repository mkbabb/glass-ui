#!/bin/bash
# The second pass's WebKit queue, one run at a time behind the WebKit lock: every cell on the
# stack and the base at 390, then at 1440.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
for spec in "st3 webkit-phone 47711" "b3 webkit-phone 47712" "st3 webkit-desktop 47713" "b3 webkit-desktop 47714"; do
    set -- $spec
    echo "$(date '+%F %T') start $1 $2"
    bash "$L/run3.sh" "$1" "$2" "$3" "$1-$2"
    echo "$(date '+%F %T') end $1 $2"
done
