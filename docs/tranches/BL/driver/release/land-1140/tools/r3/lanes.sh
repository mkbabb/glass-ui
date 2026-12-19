#!/usr/bin/env bash
# lanes.sh <chromium|webkit>: round 3's readings of the head beyond BM-5 that can reach the
# cure's lines, in one engine, inside one guarded run (WebKit under --exclusive webkit): the
# one browser file of BM-6's battery that holds a Slider (`_shared/shadow-root.browser.test.ts`,
# a pressed thumb inside a shadow root), and the exits gate's part 4, whose `still` cell holds
# a Slider under Reduce Motion (tools/r3/part4.sh, phone and desktop). The tree stays on `land`.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t; R=$L/readings/r3; E="$1"; S=$R/lanes-summary-$E.txt
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$S"; }
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
cd "$T" || exit 2
GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config "$L/tools/r2/vitest.browser.land.config.mts" --no-file-parallelism tests/components/_shared/shadow-root.browser.test.ts > "$R/shadow-root-$E.log" 2>&1
say "shadow-root rc=$?: $(grep -E 'Test Files|Tests ' "$R/shadow-root-$E.log" | tr '\n' ' ')"
for p in $E-phone $E-desktop; do
  "$L/tools/r3/part4.sh" "$p" > "$R/head-exits-$p.log" 2>&1
  say "exits4 $p rc=$?: $(tail -1 "$R/head-exits-$p.log")"
done
