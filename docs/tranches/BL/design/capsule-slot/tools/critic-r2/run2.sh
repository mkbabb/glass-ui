#!/usr/bin/env bash
# run2.sh: the hostedge cell (a host border on .dock-plate, as SITES step 3 advises), Chromium
# then Playwright WebKit (static mode is opaque, so WebKit's captures read it too). Waits for
# run.sh to finish first, so one browser run is live at a time.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/tools/critic-r2
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/readings/critic-r2
G=~/.claude/guard/guarded
export TREE=critic-r2 BASE=critic-r2b
until grep -q '^== done' "$R/run.log"; do sleep 20; done
for E in chromium webkit; do
  ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
  echo "== $(date +%H:%M:%S) $E hostedge"
  $G --timeout 20 ${ex[@]+"${ex[@]}"} -- node "$C/probe.mjs" $E "$R/$E-hostedge.json" hostedge 390,1440 light,dark > "$R/$E-hostedge.log" 2>&1
  echo "   rc=$? $(date +%H:%M:%S)"
done
echo "== done $(date +%H:%M:%S)"
