#!/bin/bash
# After the round's WebKit queue: one short run of the cells added since (the ring by
# Option+Tab, the touched sheet, the Chip) on the stack at 390.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
cd "$L" || exit 1
until grep -q "end b2 webkit-desktop" "$L/readings/r2/qwk2.out"; do sleep 20; done
echo "$(date '+%F %T') start st2 webkit-phone (ring, touch, chip)"
bash "$L/run2.sh" st2 webkit-phone 47671 st2-webkit-phone-late "r2 (ring|touch|chip)"
echo "$(date '+%F %T') end"
