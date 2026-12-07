#!/usr/bin/env bash
# MEASURE-10 H8: the Chromium legs of the hard cells' and the new cells' plants on the dev server (5594), each judged
# against the tip on the same server (RU-177), one at a time, each holding the seat (m10/seat10.py) so no item overlaps
# a WebKit batch item. Logs: logs/m10-plant-<name>.txt.
set -u; cd "$(dirname "$0")/../.."
for p in tip-hc3 hc3 tip-hc6 hc6 tip-s6-nogate s6-nogate tip-g4-scroll g4-scroll tip-g4-openseat g4-openseat tip-xf-outguard xf-outguard tip-mark mark tip-cand-ru143 cand-ru143; do
  [ -s "../logs/m10-plant-$p.txt" ] && grep -q "^== done" "../logs/m10-plant-$p.txt" && { echo "skip $p"; continue; }
  echo "$(date '+%T') $p"
  PLANT_ENGINES=chromium python3 m10/seat10.py ./m10/plantrun10.sh "$p"; rc=$?
  echo "$(date '+%T') $p rc=$rc"
  [ $rc = 75 ] && { echo "guard REFUSED"; exit 75; }
done
