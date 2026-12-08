#!/usr/bin/env bash
# plantrun10.sh <plant>: MEASURE-10 part H, one counter-test. m9m/plantrunm.sh on the tenth's tree (.m10-tip, its dev
# server 5594 through m10/serve10.sh plant) with m10/plant10.py's table; log logs/m10-plant-<plant>[.webkit].txt, rows
# rows/m10-plant-<plant>/. A dev-server plant is judged against the tip read on the same server (RU-177): `tip` as the
# plant name reads the cells with nothing applied. H4: each WebKit rows file's clock is asserted (m10/clock10.mjs) and
# printed with the judges; a WebKit cell over 12 ms is void (RU-150), its reading printed, not counted. The cells and
# judges the tenth's rulings change are in this file's tables (m10's judges where a ruling restates one). Everything
# else as m9m/plantrunm.sh's header says. `tip-<plant>` reads <plant>'s cells, side cells and judges with nothing applied;
# PLANT_CELLS overrides the probe cells. H8 adds hc3 (edge10), hc6 (the overlay unit), cand-ru143 (law10's hard cell 4),
# g4-scroll's reach in law 7's form (law10), mark10 beside mark8, and cells10's o427 and xfout for g4-openseat and
# xf-outguard. Part M's resume (2026-12-07): ru140-out, S3's cure taken back, reads cand-ru140's cells (face9 and the
# head row), since on fd6dc77cc the cure is built and the plant is its absence; ru127-hold reads cells10's rail (atlas's
# rail form, part S's S5 cell), its RU-127 cell. ru140-out's WebKit leg reads the head row alone: face9's box clause cannot
# separate it (part H5), and face9's composed pages wait out 60 s each in WebKit on the dev server (22 min a run, 22:08).
# Below, the ninth's header:
set -u
H="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
P="$1"; K="${P#tip-}"; S="$P"; case "$P" in tip-*) S=tip;; esac; ENGINES="${PLANT_ENGINES:-chromium webkit}"; PL="$H/m10/plant10.py"; export PYTHONDONTWRITEBYTECODE=1
X="${PLANT_PFX:-m10}"  # part M: PLANT_PFX=m10m names its logs, rows and side tags apart from part H's
if [ "$ENGINES" = webkit ]; then log="$L/$X-plant-$P.webkit.txt"; else log="$L/$X-plant-$P.txt"; fi; tmp="$log.part"
has() { case " $ENGINES " in *" $1 "*) return 0;; esac; return 1; }
probe_cells() { case "$1" in
  g2-clock|g2-held|g2-laneinset|g2-step) echo p3-fold-pill-fine;; g2-curve) echo "p9-tall-fine p9-tall-dark p3-swap-layers-fine p3-fold-flow-fine";;
  g2-touch) echo p3-fold-transport-coarse;; g2-rim) echo p3-fold-rim-fine;; g3-hold) echo "p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-unfold-50-out";;
  g4-join) echo p3-seatset-fine;; g2-lane) echo "p9-persist-fine p3-region-fine";;
  g4-ghost) echo "p3-seatset-fine p3-seatset-coarse";; g4-snap2) echo "p3-seat-coarse p3-seat-long-coarse";; g4-scroll) echo p3-seat-long-coarse;;
  g6-flow) echo "p3-hover-fine p4-hover-390 p4-hover-key";; g6-overflow) echo "p4-hover-key p9-press-fine";;
  g9-scope|g9-three) echo "p3-fold-pill-fine p9-tiers-fine";;
  g10-rm) echo "p3-fold-pill-rm p3-swap-xf-rm p3-swap-layers-rm";; g2-fitwhole) echo "p3-fold-pill-fine p3-fold-ctl6-c360 p3-fold-transport-rm";;
  g2-whole-never) echo "p3-fold-many-coarse p3-fold-many-c360";; g2-whole-length|g2-room) echo p5-many-lift-fine;; g4-openseat) echo p3-seat-fine;;
  g2-nocut) echo "p3-fold-outlet-fine p3-region-fine";; g2-facehalf) echo "p3-fold-pill-fine p3-fold-rim-coarse p3-fold-ctl-te-parent-coarse";;
  s6-words) echo p6-words-fine;; fill1) echo "p10-curword-fine p6-words-fine";; s6-nogate) echo p9-press-fine;;
  hc3) echo "p10-edge-fine p10-edge-390";; cand-ru143) echo "p10-edge-fine p9-persist-fine";;
  *) echo "";; esac; }
side_cmd() { local E="$2"; case "$1" in
  g1-linger) echo "node m9/h1.mjs 5594 m10-plant-g1-linger --engine $E --only k";;
  g1-afterseat) echo "node m9/h1.mjs 5594 m10-plant-g1-afterseat --engine $E --only k2";;
  g1-presshold) echo "node m9/h1.mjs 5594 m10-plant-g1-presshold --engine $E --only finger";;
  g8-nohold) echo "node m9/h1.mjs 5594 m10-plant-g8-nohold --engine $E --only menu";;
  g1-lift) echo "node m6/cells6.mjs 5594 m10-g1-lift --engine $E --only finger,tapseat,c390";;
  g7-provide) echo "env LOG_TAG=m10-g7-provide node g7.mjs 5594 --engine $E";;
  g8-hold) echo "env LOG_TAG=m10-g8-hold node g8.mjs 5594 --engine $E; node m6/cells6.mjs 5594 m10-g8-hold --engine $E --only hoveresc,sheetout";;
  g8-exempt|g8-trigger) echo "node m8/trig8.mjs 5594 m10-$1 --engine $E";;
  g2-lane) echo "node m9/frames9.mjs 5594 m10-plant-g2-lane --engine $E --cell w-persist --scheme light";;
  touchcure) echo "node m8/trig8.mjs 5594 m10-touchcure --engine $E --only select-touch,sheet-touch,sheet-touch-scrim";;
  g13-safe) [ "$E" = chromium ] && echo "node m6/cells6.mjs 5594 m10-g13-safe --engine $E --only safearea";;
  g13-shown) echo "node m9/g13b.mjs 5594 m10-plant-g13-shown --engine $E";;
  g11-rest) [ "$E" = chromium ] && echo "node s9/cost9.mjs 5594 m10-g11-rest --reps 1" || echo "node s9/cost9.mjs 5594 m10-g11-rest --engine webkit";;
  s7-nogate) [ "$E" = chromium ] && echo "node s9/cost9.mjs 5594 m10-s7-nogate --reps 1 --cells w-pill,w-flow";;
  g14-fitmemory|g14-fitsibs) echo "node m7/fit7.mjs 5594 m10-$1 --engine $E";;
  g15-baked|g15-onestep) echo "node m9/ink9.mjs 5594 m10-plant-$1 --engine $E --pages nav,action-row,canvas-tools,dials --grounds field,flat --base ../logs/m8-ink-base.$E.json";;
  s4-cureqhover) echo "node m9/ink9.mjs 5594 m10-plant-s4-cureqhover --engine $E --pages nav --grounds flat";;
  g13-tabsvg|iconword) echo "node m8/census8.mjs 5594 m10-$1 --engine $E";;
  facerule|s1-facepad) echo "node m9/face9.mjs 5594 m10-plant-$1 --engine $E";;
  cand-ru140) echo "node m9/face9.mjs 5594 m10-plant-$1 --engine $E; node m9m/atlashead.mjs 5594 m10-plant-$1 --engine $E";;
  ru140-out) [ "$E" = webkit ] && echo "node m9m/atlashead.mjs 5594 m10-plant-$1 --engine $E" || echo "node m9/face9.mjs 5594 m10-plant-$1 --engine $E; node m9m/atlashead.mjs 5594 m10-plant-$1 --engine $E";;
  g13-trigseat|g4-groupframe) echo "node m7/adds7.mjs 5594 m10-$1 --engine $E";;
  s5-tab38|s5-trigrun|s5-ctlglyph) echo "node s9/trig9.mjs 5594 m10-plant-$1 --engine $E";;
  s4-channel|s4-toggle08) echo "node s9/seg9.mjs 5594 m10-plant-$1 --engine $E";;
  dark|s3-nodark) echo "node s9/level9.mjs 5594 m10-plant-$1 --engine $E";;
  s3-moresel) echo "node m10/level10.mjs 5594 m10-plant-$1 --engine $E | node -e 'let s=\"\";process.stdin.on(\"data\",d=>s+=d).on(\"end\",()=>{const o=JSON.parse(s);for(const r of o.rows)console.log(r.id,\"want\",r.want,\"level\",r.level,r.ok?\"ok\":\"FAIL\");console.log(\"level10:\",JSON.stringify(o.summary))})'";;
  fold) echo "node s8/fold8b.mjs 5594 m10-fold --engine $E";;
  mark) echo "node s8/mark8.mjs 5594 m10-mark --engine $E; node m10/mark10.mjs 5594 m10-plant-mark --engine $E";;
  g4-openseat) echo "node m10/cells10.mjs 5594 m10-plant-g4-openseat --engine $E --only o427";;
  xf-outguard) echo "node m10/cells10.mjs 5594 m10-plant-xf-outguard --engine $E --only xfout";;
  ru127-hold) echo "node m10/cells10.mjs 5594 m10-plant-ru127-hold --engine $E --only rail";;
  *) echo "";; esac; }
unit_cmd() { case "$1" in
  g1-lift|g1-presshold|g1-frompress) echo "tests/components/custom/dock/GlassDock.posture.test.ts -t G-1";;
  mark) echo "tests/components/custom/dock/GlassDock.run-mark.test.ts";;
  hc6) echo "tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts";;
  g14-rmclock) echo "tests/components/custom/dock/GlassDock.motion-parity.test.ts";;
  *) echo "";; esac; }
judge() { local F; F=$(ls "$R/$X-plant-$P"/*.rows.json 2>/dev/null); [ -z "$F" ] && return; case "$K" in
  g2-clock|g3-hold|g10-rm|g2-laneinset|g2-nocut|g2-facehalf) for E in chromium webkit; do echo "-- judge8 $E"; node "$H/m8/judge8.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done;;
  g2-step|g9-scope|g9-three) for E in chromium webkit; do echo "-- op9 $E"; node "$H/m9/op9.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done;;
  g4-snap2) node "$H/m3/seat4.mjs" $F; node "$H/m6/read6.mjs" $F;;
  g4-scroll) node "$H/m3/seat4.mjs" $F; node "$H/m6/read6.mjs" $F; node "$H/m10/law10.mjs" --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $F;;
  g2-room) node "$H/m6/read6.mjs" $F; node "$H/m8/judge8.mjs" $F;;
  g4-ghost|s6-words|fill1) node "$H/m10/ink10.mjs" $F; node "$H/m6/read6.mjs" $F;;
  g6-flow) node "$H/m7/g6c.mjs" $F;;
  g6-overflow) node "$H/m7/g6c.mjs" $(ls "$R/$X-plant-$P"/p4-*.rows.json); node "$H/m9/g6d.mjs" $(ls "$R/$X-plant-$P"/p9-press-*.rows.json);;
  s6-nogate) node "$H/m9/g6d.mjs" $F;;
  g2-curve) node "$H/m6/read6.mjs" $F; node "$H/m9/corner9.mjs" $F;;
  g2-lane) node "$H/m10/lane10.mjs" $F;;
  hc3) node "$H/m10/edge10.mjs" $F;;
  cand-ru143) node "$H/m10/law10.mjs" --q plate.l,plate.r,persistent.x,pend.x $F;;
  *) node "$H/m6/read6.mjs" $F;;
  esac; }
scen() { for d in scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; echo "MISSING-$1"; }
revert() { if [ -d "$T/.s9-orig/$S" ]; then python3 "$PL" "$T" "$S" revert >> "$tmp" 2>&1; fi; }
trap revert EXIT INT TERM
echo "== $P [$ENGINES] $(date '+%F %T') (load $(sysctl -n vm.loadavg))" > "$tmp"
"$H/m10/serve10.sh" plant fresh >> "$tmp" 2>&1
for d in "$T"/.s9-orig/*; do [ -d "$d" ] || continue; echo "-- a plant left applied: $(basename "$d"), reverted" >> "$tmp"; python3 "$PL" "$T" "$(basename "$d")" revert >> "$tmp" 2>&1; done
[ "$S" = tip ] || python3 "$PL" "$T" "$S" check >> "$tmp" 2>&1 || { echo "plant site not on the tip" >> "$tmp"; mv "$tmp" "$log"; trap - EXIT; exit 0; }
if [ "$P" = g12-scale ]; then
  echo "-- the tree's src" >> "$tmp"; G12_TREE="$T" node "$H/pm/g12.mjs" >> "$tmp" 2>&1
  python3 "$PL" "$T" "$P" apply >> "$tmp" 2>&1
  echo "-- under the plant" >> "$tmp"; G12_TREE="$T" node "$H/pm/g12.mjs" >> "$tmp" 2>&1
  revert; python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1 || { mv "$tmp" "$log"; exit 3; }
  echo "== done $(date '+%F %T')" >> "$tmp"; mv "$tmp" "$log"; exit 0
fi
[ "$S" = tip ] || python3 "$PL" "$T" "$S" apply >> "$tmp" 2>&1 || { echo "apply failed" >> "$tmp"; mv "$tmp" "$log"; exit 0; }
sleep 4
u=""; has chromium && u=$(unit_cmd "$K")
if [ -n "$u" ]; then (cd "$T" && $G --light --timeout 15 -- node_modules/.bin/vitest run $u --maxWorkers=2 --reporter=verbose 2>&1 | grep -E "✓|×|✗|FAIL|Tests |Test Files|AssertionError|expected" | head -60) >> "$tmp" 2>&1; echo "unit rc=$?" >> "$tmp"; fi
cells="${PLANT_CELLS:-$(probe_cells "$K")}"; mkdir -p "$R/$X-plant-$P"
for E in $ENGINES; do rm -f "$R/$X-plant-$P"/*.$E.*; done
for E in $ENGINES; do
  cmd=""
  for c in $cells; do cmd="${cmd:+$cmd; }node probe.mjs $W dock-wi8 $(scen $c) --port 5594 --engine $E --out ../rows/$X-plant-$P --no-strip 2>&1 | cut -c1-200"; done
  s=$(side_cmd "$K" "$E" | sed "s/m10-plant-$K /@@-plant-$P /g; s/m10-$K /@@-$P /g; s/ m10-plant-/ @@-plant-/g; s/LOG_TAG=m10-/LOG_TAG=@@-/g; s/@@/$X/g"); [ -n "$s" ] && cmd="${cmd:+$cmd; }$s"
  [ -z "$cmd" ] && continue
  echo "-- $E $(date '+%T') (load $(sysctl -n vm.loadavg))" >> "$tmp"
  if [ "$E" = webkit ] && [ "${WK_HELD:-0}" = 1 ]; then (cd "$H" && $G --timeout 45 -- "$H/m10/at10.sh" "plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1
  elif [ "$E" = webkit ]; then (cd "$H" && $G --exclusive webkit --timeout 45 -- "$H/m10/at10.sh" "plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1
  else (cd "$H" && $G --timeout 45 --cpu-cores 0 -- "$H/m10/at10.sh" "plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1; fi
  rc=$?; echo "$E rc=$rc" >> "$tmp"
  [ $rc = 75 ] && { echo "guard REFUSED" >> "$tmp"; revert; mv "$tmp" "$log"; exit 75; }
done
revert
python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1 || { echo "TREE NOT CLEAN after $P" >> "$tmp"; mv "$tmp" "$log"; exit 3; }
[ -n "$cells" ] && { echo "-- judge" >> "$tmp"; (cd "$H" && judge) >> "$tmp" 2>&1; }
has webkit && ls "$R/$X-plant-$P"/*.webkit.*.rows.json >/dev/null 2>&1 && { echo "-- the WebKit row clock (RU-150)" >> "$tmp"; node "$H/m10/clock10.mjs" $(ls "$R/$X-plant-$P"/*.webkit.*.rows.json) >> "$tmp" 2>&1; }
has webkit && for f in "$R/$X-plant-$P"/*.rows.json; do [ -f "$f" ] && gzip -f "$f"; done
echo "== done $(date '+%F %T')" >> "$tmp"
mv "$tmp" "$log"
