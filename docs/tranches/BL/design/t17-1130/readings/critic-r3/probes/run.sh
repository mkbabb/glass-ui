#!/usr/bin/env bash
# run.sh: pause.cjs on the base, round 2's rows carried to 11.2.2 (r3c) and the cure, Chromium
# (ANGLE Metal, so the Aurora draws its frames) and then Playwright WebKit under the machine's
# one WebKit hold. Each run guarded; logs and readings in readings/critic-r3/.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/critic-r3
L=$D/trees/critic3-out
cd "$O/probes" || exit 1
B=("base=$L/lib-base" "r3c=$L/lib-r3c" "cure=$L/lib-cure")
for E in ${ENGINES:-chromium webkit}; do
  X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
  echo "$(date '+%Y-%m-%d %H:%M:%S') $E start" >> "$O/runs.txt"
  CRIT_GPU=1 ~/.claude/guard/guarded ${X[@]+"${X[@]}"} --timeout 25 -- node pause.cjs "$E" "$O/pause-$E.json" "${B[@]}" > "$O/pause-$E.log" 2>&1
  echo "$(date '+%Y-%m-%d %H:%M:%S') $E exit $?" >> "$O/runs.txt"
done
