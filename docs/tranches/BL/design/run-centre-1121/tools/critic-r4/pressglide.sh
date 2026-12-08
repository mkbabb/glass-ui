#!/usr/bin/env bash
# pressglide.sh <chromium|webkit>: the press-during-glide cells (critic4.mjs `pressglide`) in one
# engine, inside ONE guarded call (WebKit under `guarded --exclusive webkit`): at 1440, full motion
# and Reduce Motion, A five seats along, B the seat before the current one, the glide begun by a
# click on A and by the page's own aria-current move, the press on B 150 to 300 ms after; and the
# WebKit wiggle cells (the press moved 3 px toward its seat's middle). 11.2.1 (base-br) and the row.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
O=$L/readings/critic-r4
E="$1"
cd "$L" || exit 1
for how in click cur; do
  echo "$(date '+%H:%M:%S') pressglide $how $E"
  PG_A=5 PG_HOW=$how PG_WAITS=150,200,250,300 SCENES=pressglide node tools/critic-r4/critic4.mjs "$E" "$O/$E-pressglide-$how.json" dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-pressglide-$how.log" 2>&1 || echo "exit $?"
done
if [ "$E" = webkit ]; then
  echo "$(date '+%H:%M:%S') wiggle $E"
  SCENES=wiggle node tools/critic-r4/critic4.mjs "$E" "$O/$E-wiggle.json" light-390-fine-full,dark-1440-fine-full > "$O/$E-wiggle.log" 2>&1 || echo "exit $?"
fi
echo "$(date '+%H:%M:%S') done $E"
