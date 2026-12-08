#!/usr/bin/env bash
# batch-before.sh <chromium|webkit>: the witness cells' "before" side in one guarded call (WebKit
# under `guarded --exclusive webkit`), from pages already built in trees/t, so it needs no checkout
# there and can run while the fix is built:
#   probes   probe.mjs theme, theme-x, focus, fade, fade-fold on 11.2.1 (v1121);
#   critics  the press-glide scene (critic4) and the hold scene (critic3) on 11.2.1 and the row
#            as its lane cut it (row1).
# Out: readings/batch1/<engine>-<scenario>-before.{json,log}.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
O=$L/readings/batch1
E="$1"
mkdir -p "$O"
cd "$L/tools" || exit 1
say() { echo "$(date '+%H:%M:%S') $*"; }
for s in theme theme-x focus fade fade-fold; do
  say "probe $s $E v1121"
  node probe.mjs "$E" "$s" v1121 "$O/$E-$s-before.json" > "$O/$E-$s-before.log" 2>&1 || echo "exit $?"
  echo "  v1121 $(grep -c ' GREEN' "$O/$E-$s-before.log") green $(grep -c ' RED' "$O/$E-$s-before.log") red; errors $(grep -c ' ERROR' "$O/$E-$s-before.log")"
done
for how in click cur; do
  say "pressglide $how $E v1121,row1"
  TREES=v1121,row1 PG_A=5 PG_HOW=$how PG_WAITS=150,200,250,300 SCENES=pressglide node critic4-land.mjs "$E" "$O/$E-pressglide-$how-before.json" dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-pressglide-$how-before.log" 2>&1 || echo "exit $?"
done
for ms in 120 80; do
  say "hold $ms $E v1121,row1"
  TREES=v1121,row1 SCENES=hold MOUNTS=0,1 HOLD_MS=$ms node critic3-land.mjs "$E" "$O/$E-hold-$ms-before.json" light-390-fine-full,light-390-fine-reduce,dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-hold-$ms-before.log" 2>&1 || echo "exit $?"
done
say "done $E"
