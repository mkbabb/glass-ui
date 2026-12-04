#!/usr/bin/env bash
# run3.sh: the rmveil cell on the base tree, Chromium (WebKit's captures paint the static plate
# too, so it runs there as well). Waits for run2.sh to finish first.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/tools/critic-r2
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/readings/critic-r2
G=~/.claude/guard/guarded
export TREE=critic-r2 BASE=critic-r2b
until grep -q '^== done' "$R/run2.log" 2>/dev/null; do sleep 20; done
for E in chromium webkit; do
  ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
  echo "== $(date +%H:%M:%S) $E rmveil"
  $G --timeout 20 ${ex[@]+"${ex[@]}"} -- node "$C/probe.mjs" $E "$R/$E-rmveil.json" rmveil 390,1440 light,dark > "$R/$E-rmveil.log" 2>&1
  echo "   rc=$? $(date +%H:%M:%S)"
done
echo "== done $(date +%H:%M:%S)"
