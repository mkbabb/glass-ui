#!/usr/bin/env bash
# builds.sh <name:ref>...: each witness page this seat reads, built from trees/t at its ref,
# one after another, inside one guarded run. Names: bm5-<label> (BM-5's page with part 1's
# critic fixtures, trees/harness-<label>), glide-<label> (the glide critic's pages,
# trees/glide-<label>), and shape|hint|latch-<label> (the lane's harness in the demo,
# trees/<lane>-dist-<label>). Logs readings/builds.log.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
log=$L/readings/builds.log
for job in "$@"; do
  name=${job%%:*}; ref=${job#*:}; kind=${name%%-*}; label=${name#*-}
  t0=$(date +%T)
  case $kind in
    bm5) "$L/tools/build-bm5.sh" "$ref" "$label" > "$L/readings/build-$name.txt" 2>&1 ;;
    glide) "$L/tools/glide/witness/build.sh" "$ref" "$label" > "$L/readings/build-$name.txt" 2>&1 ;;
    shape|hint|hintbase|latch) "$L/tools/build-harness.sh" "$kind" "$ref" "$label" > "$L/readings/build-$name.txt" 2>&1 ;;
    *) echo "no kind $kind" > "$L/readings/build-$name.txt"; false ;;
  esac
  rc=$?
  echo "$t0-$(date +%T) $name from $ref ($(git -C "$L/trees/t" rev-parse --short "$ref")) rc=$rc $(tail -1 "$L/readings/build-$name.txt" | cut -c1-160)" | tee -a "$log"
done
