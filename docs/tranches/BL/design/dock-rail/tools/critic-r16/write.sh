#!/usr/bin/env bash
# write.sh <chromium|webkit> (the round-16 critic): probe-c16w.mjs, the page writing the seat's own inline filter
# (brightness(0.5)) during the fade, as a site's `:style` binding does: in the fold's own task (WRITE_AT=0), in its
# first frame (1) and in its fourth (4); and in the first frame with the dock opened again in the same frame
# (REFOLD=1). Trees: cr14-base (the round-14 critic's archive of b172fbfed with no GM-12, and its build; read only),
# cr15-cure (read only), cr16-cure and cr16-alt (cr16-cure with readings/critic-r16/alt-own-write.diff). Run it under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r16; E="$1"; LOG=$L/readings/critic-r16/chain.log
cd "$L/tools/critic-r16" || exit 1
for w in 0 1 4; do
  echo "$(date +%T) start $E write$w" >> "$LOG"
  WRITE_AT=$w node probe-c16w.mjs "$E" "$R/$E-write$w.json" cr14-base,cr15-cure,cr16-cure,cr16-alt direct,tfilter > "$R/$E-write$w.log" 2>&1
  echo "$(date +%T) end $E write$w rc=$?" >> "$LOG"
done
echo "$(date +%T) start $E write1-rf" >> "$LOG"
WRITE_AT=1 REFOLD=1 node probe-c16w.mjs "$E" "$R/$E-write1-rf.json" cr15-cure,cr16-cure,cr16-alt direct > "$R/$E-write1-rf.log" 2>&1
echo "$(date +%T) end $E write1-rf rc=$?" >> "$LOG"
# cr16-alt beside the cure on the change-back cells and a fold alone (probe-c16.mjs).
for c in "rf1-alt REFOLD=1 tfilter,tall,tdelay" "rf1rc1-alt REFOLD=1 RECLOSE=1 tfilter" "plain-alt _=0 direct,contents,tfilter"; do
  set -- $c; name=$1; shift; modes=${@: -1}; envs=("${@:1:$#-1}")
  echo "$(date +%T) start $E $name" >> "$LOG"
  env "${envs[@]}" node probe-c16.mjs "$E" "$R/$E-$name.json" cr16-alt "$modes" > "$R/$E-$name.log" 2>&1
  echo "$(date +%T) end $E $name rc=$?" >> "$LOG"
done
# a site's inline box-shadow on the dock's root (probe-c16s.mjs).
echo "$(date +%T) start $E shadow" >> "$LOG"
node probe-c16s.mjs "$E" "$R/$E-shadow.json" cr14-base,cr16-cure,cr16-alt > "$R/$E-shadow.log" 2>&1
echo "$(date +%T) end $E shadow rc=$?" >> "$LOG"
