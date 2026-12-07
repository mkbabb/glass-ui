#!/usr/bin/env bash
# paint-base.sh <chromium|webkit>: the paint read (paint.mjs) on release/11.2.1 before this
# landing (base, 4a9f4a5 = ac9de04cd outside docs/), at 1440 and 390, light and dark. Run
# after build-pages.sh base=4a9f4a5.
set -uo pipefail
E="$1"
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
O=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r2
cd "$T" || exit 1
for w in 1440 390; do
  echo "$(date '+%H:%M:%S') start paint-$E-$w-base"
  env TREES=base VW=$w node r2/paint.mjs "$E" "$O/paint-$E-$w-base.json" > "$O/paint-$E-$w-base.log" 2>&1
  echo "$(date '+%H:%M:%S') end paint-$E-$w-base rc $?"
done
