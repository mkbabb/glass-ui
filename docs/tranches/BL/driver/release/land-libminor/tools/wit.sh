#!/bin/bash
# wit.sh <lane> <label> [short]: that lane's witnesses in Chromium over the build <label>, one browser run after another. Prints a line a script.
set -uo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); G="$HOME/.claude/guard/guarded"; l=$1; n=$2; short=${3:-}; W=$L/w/$l; R=$L/readings/$l; O=$R/$n-chromium; mkdir -p "$O"
one() { local k=$1; shift; while [ -e "$HOME/.claude/guard/DISK-LOW" ]; do sleep 10; done; while [ -e "$L/trees/.wk" ] || [ -e "$L/trees/.building" ]; do sleep 5; done; touch "$L/trees/.cr"; "$@" > "$O/$k.log" 2>&1; local rc=$?; rm -f "$L/trees/.cr"; echo "$l $n $k exit $rc : $(grep -vE 'guarded|WARN' "$O/$k.log" | tail -1 | cut -c1-200) $(date +%H:%M:%S)"; }
case $l in
  upkeep) cd "$W/witness"; for s in edge ring layer; do one $s $G -- node $s.mjs --build "$n"; done; one render env BUILD="$n" $G --light -- node ssr/render.mjs; one hydrate $G --timeout 60 -- node ssr/hydrate.mjs --build "$n" ;;
  a11y) cd "$W/witness"; S="light:1440 dark:390 light:390 dark:1440"; [ -z "$short" ] || S="light:1440 dark:390"
    for c in $S; do for s in rest edges find loops marks forms text parts routes; do [ -n "$short" ] && [ "$c$s" = dark:390routes ] && continue; one "$s-${c/:/-}" $G --timeout 25 -- node $s.mjs --eng chromium --build "$n" --t "${c%:*}" --w "${c#*:}"; done; done ;;
  parts) cd "$W/witness"; for s in ${PARTS:-near rim hit look fields rtl base shadow cost}; do one $s $G --timeout 30 -- node $s.mjs --build "$n"; done
    [ -n "$short" ] || one routes $G --timeout 40 -- node routes.mjs --build "$n" --only '^/(containers/configurator|data/data-table|dock.*|forms/slider)$' ;;
  defaults) one all $G --timeout 60 -- node "$W/harness/witness.mjs" "$n" chromium all ;;
  material) one measure $G --timeout 45 -- node "$W/witness/measure.mjs" "$n" chromium; one r3 env LABELS="$n" $G --timeout 30 -- node "$W/witness/r3.mjs" chromium; one r4 env LABELS="$n" $G --timeout 30 -- node "$W/witness/r4.mjs" chromium ;;
  tile) cd "$W"; one probe $G --timeout 30 -- node tools/probe.mjs --label "$n" --engine chromium ;;
esac
