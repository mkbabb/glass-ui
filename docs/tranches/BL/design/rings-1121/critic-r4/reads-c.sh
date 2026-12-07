#!/usr/bin/env bash
# reads-c.sh: the critic's third builds (mount c4 with a live destructive primary and secondary Button on
# the page, on a card and in the Dialog's footer) into trees/crit3/w-dist-<branch>c, then their Chromium
# read. Builds write into names that do not exist yet, so nothing is removed.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T=$L/trees/crit3
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
[ ! -e "$T/w-dist" ] || { echo "w-dist present"; exit 1; }
for b in base4 cure4; do
  [ ! -e "$T/w-dist-${b}c" ] || { echo "w-dist-${b}c present"; exit 1; }
  git -C "$T" checkout -q "$b"
  cp -R "$L/critic-r4/w/." "$T/w-src/"
  echo "$(date +%T) build $b"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
  mv "$T/w-dist" "$T/w-dist-${b}c"
done
git -C "$T" checkout -q cure4
echo "$(date +%T) builds done"
cd "$L/critic-r4"
$G --timeout 20 -- bash -c "SUF=c node probe.mjs chromium readings/chromium-3.json light,dark 0 dps,dlg2" 2>&1 | grep -v ARMED | tail -6
echo "$(date +%T) chromium-3 rc=${PIPESTATUS[0]}"
