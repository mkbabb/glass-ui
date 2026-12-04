#!/bin/bash
# The round's WebKit queue, one run at a time behind the WebKit lock.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
for spec in "st2 webkit-phone 47631" "b2 webkit-phone 47632" "st2 webkit-desktop 47633" "b2 webkit-desktop 47634"; do
    set -- $spec
    echo "$(date '+%F %T') start $1 $2"
    bash "$L/run2.sh" "$1" "$2" "$3" "$1-$2"
    echo "$(date '+%F %T') end $1 $2"
done
