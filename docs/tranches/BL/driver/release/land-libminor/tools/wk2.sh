#!/bin/bash
# wk2.sh <chunk[,chunk]> <label>: one hold of the machine's WebKit lock, one browser after another. Run through wk-all.sh.
L=$(cd "$(dirname "$0")/.." && pwd); c=$1; n=$2; touch "$L/trees/.wk"; trap 'rm -f "$L/trees/.wk"' EXIT
O=$L/readings/webkit/$n; mkdir -p "$O"
one() { local k=$1; shift; "$@" > "$O/$k.log" 2>&1; echo "$c $n $k exit $? : $(grep -v WARN "$O/$k.log" | tail -1 | cut -c1-200) $(date +%H:%M:%S)"; }
a() { cd "$L/w/a11y/witness" || exit; local s; for s in $3; do one "a11y-$s-$1-$2" node $s.mjs --eng webkit --build "$n" --t "$1" --w "$2"; done; }
d() { one "defaults-$1" node "$L/w/defaults/harness/witness.mjs" "$n" webkit "$2"; }
p() { cd "$L/w/parts/witness" || exit; local s; for s in "$@"; do one "parts-$s" node $s.mjs --build "$n" --eng webkit; done; }
u() { cd "$L/w/upkeep/witness" || exit; one "$(echo "upkeep-$1${3:+-$c}" | tr / -)" node "$@" --build "$n" --eng webkit; [ "${2:-}" != --only ] || mv "$L/w/upkeep/readings/ssr-hydrate-$n-webkit-part.json" "$L/w/upkeep/readings/ssr-hydrate-$n-webkit-$c.json"; }
m() { one "material-$1" env LABELS="$n" ONLY="${3:-}" TAG="$4" node "$L/w/material/witness/$2.mjs" ${5:-webkit}; }
M1=plates,field,menu; M2=select,popover,tooltip,toggle,tints,seated,chips,fills,parts,dialog
for c in ${1//,/ }; do case $c in
  own) one cures node "$L/w/cures/cures.mjs" --build "$n" --eng webkit ;;
  place) one place node "$L/tools/place.mjs" "$L/w/a11y/trees/out-$n/demo" "$n" webkit ;;
  upkeep) u ring.mjs; u layer.mjs ;;
  ssr) u ssr/hydrate.mjs --pages main ;;
  a1) a light 1440 "rest edges" ;; a2) a light 1440 "find loops marks forms text parts" ;; a3) a dark 390 "rest edges" ;; a4) a dark 390 "find loops marks forms text parts" ;;
  a5) a dark 1440 "rest edges" ;; a6) a dark 1440 "find loops marks forms text parts" ;; a7) a light 390 "rest edges" ;; a8) a light 390 "find loops marks forms text parts" ;;
  r1) a light 1440 routes ;; r2) a dark 390 routes ;; r3) a dark 1440 routes ;; r4) a light 390 routes ;;
  d1) d 1 route,place,fade,throws,bound,hold,press ;; dr) d route route ;; d2) d 2 weight,status,enter,overlay,commit,fling ;; d3) d 3 motion,parts,roots,rest,fields,states,easing,config ;;
  p1) p near rim hit fields ;; p2) p rtl look shadow cost ;; p3) p base ;;
  rt1) cd "$L/w/parts/witness" && one parts-routes-1 node routes.mjs --build "$n" --eng webkit --tag -1 --only '^/(containers/configurator|data/data-table|forms/slider|dock|dock/(capsule|nav|chrome))$' ;;
  rt2) cd "$L/w/parts/witness" && one parts-routes-2 node routes.mjs --build "$n" --eng webkit --tag -2 --only '^/dock/(rail|figure-tools|dials|canvas-tools|transport|pager|corner-controls|action-row)$' ;;
  h1) u ssr/hydrate.mjs --only '^/(foundations|substrates|display)/' ;; h2) u ssr/hydrate.mjs --only '^/(forms|containers)/' ;; h3) u ssr/hydrate.mjs --only '^/(navigation|dock|data)/' ;; h4) u ssr/hydrate.mjs --only '^/(feedback|motion|compositions)/' ;;
  reach) one cures-reach node "$L/w/cures/cures.mjs" --build "$n" --eng webkit --only '^reach' ;;
  tile) cd "$L/w/tile" && one tile node tools/probe.mjs --label "$n" --engine webkit ;;
  m1) one material-measure-1 env ONLY="$M1" TAG=wk1 node "$L/w/material/witness/measure.mjs" "$n" webkit ;; m2) one material-measure-2 env ONLY="$M2" TAG=wk2 node "$L/w/material/witness/measure.mjs" "$n" webkit ;;
  m3) one material-r3 env LABELS="$n" node "$L/w/material/witness/r3.mjs" webkit ;;
  m4) one material-r4-2311 env LABELS="$n" TAG=-2311 node "$L/w/material/witness/r4.mjs" webkit section,dock,host,rung ;;
  m5) one material-r4-2370 env LABELS="$n" TAG=-2370 PW=/Users/mkbabb/Programming/gregg/node_modules node "$L/w/material/witness/r4.mjs" webkit section,dock,host,rung ;;
  m6) one material-mix-2370 env LABELS="$n" TAG=-mix PW=/Users/mkbabb/Programming/gregg/node_modules node "$L/w/material/witness/r4.mjs" webkit mix ;;
  lv) cd "$L/trees/t" && one shadow-level env GLASS_BROWSER=webkit node_modules/.bin/vitest run --config vitest.browser.config.ts tests/styles/shadow-level.browser.test.ts ;;
esac; done
