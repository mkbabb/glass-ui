#!/usr/bin/env bash
# plantrun14mm.sh <plant>|tip-<plant>: MEASURE-14 part M. m14/plantrun14m.sh on the fourteenth tip (ae083394b, laid in .s13-tree)
# with m14m/plant14m.py's table (the earlier plants, part H's, the ones S's cures moved re-anchored, and one `s14-` plant per
# cure of part S), the tree checked against its own ref (.s13-ref), and the cells and judges of the fourteenth's cures added
# (each s14- plant reads the cells part S read its cure on; G-3 by m14/face14.py, the seat-set route by m14/seatset14.py,
# the swap's turn by path, B by m14/cont14.py). Logs: logs/m14m-plant-<plant>[.webkit].txt. plantrun14m.sh's header follows.
# plantrun14m.sh <plant>|tip-<plant>: MEASURE-14 part H.1 (RU-401). m13m/plantrun13m.sh with the build check: a plant's
# page is built by m14/build14m.sh, and the runner stops on a non-zero build code, and reads the build's own stamp
# (`plant14.txt` in the output directory, written only after the build exits 0) and goes on only if it names this plant
# and this build's start; otherwise the item prints NOT READ with the reason and no cell is read. The output directory is
# emptied by the build itself (vite's --emptyOutDir); nothing is removed by any other route. Logs: logs/m14m-plant-*.
# plantrun13m.sh's header follows.
# plantrun13m.sh <plant>|tip-<plant>: MEASURE-13 part M, one counter-test on a build of the one tree (.s13-tree, the
# thirteenth tip da809e2d1): m12m/plantrun12m.sh with m13m/plant13m.py's table (every earlier plant, part H's, the ones the
# thirteenth's source moved re-anchored, and one `s13-` plant per cure of part S). The tip's side reads the one build
# (dist-s13, wdist-s13); a plant is applied, its page built into one reused directory (dist-plant13 or wdist-plant13,
# emptied by the build itself: m13m/build13m.sh), reverted, and the tree checked equal to its ref; no build or tree is
# removed by any route. Cells and judges as plantrun12m's, with part H's cells for the thirteenth's plants. Logs:
# logs/m13m-plant-<plant>[.webkit].txt; rows rows/m13m-plant-<plant>/. plantrun12m's header follows.
# plantrun12m.sh <plant>|tip-<plant>: MEASURE-12 part M, one counter-test on a build: m11m/plantrun11m.sh on the twelfth
# tip 01bbb68e7 (src 5fe1aa045) with m12m/plant12m.py's table (m12/plant12.py's and the eleventh's plants, the ones S1 to
# S4 moved re-anchored, and one `s12-` plant per S cure). The tip reads use the one build (dist-tip, wdist-tip); probes run
# m12/probe12.mjs; the corner clause is judge12's, the curve read12's; ends12 for ends11. H's plants and the s12- plants
# read the cells part H read them on (m12/b3.sh, b4w.sh, b5.sh, b8.sh), and each s12- plant the cells of the clause its
# cure answers. Logs: logs/m12m-plant-<plant>[.webkit].txt; rows rows/m12m-plant-<plant>/.
# plantrun11m's header:
# plantrun11m.sh <plant>|tip-<plant>: MEASURE-11 part M, one counter-test ON A BUILD (RULINGS-10's order: a plant whose
# clause depends on ground, timing or touch is read on a build; every plant is read so here). m10/plantrun10.sh's
# tables (with the eleventh's plants added, judge11 in place of judge8) on .m10-tip at the merged tip 51be9b238 and
# m11m/plant11m.py's table. A plant is applied, its page built (the demo to .m10-tip/dist-plant-<plant>, or the
# invitation-form page to .m10-tip/wdist-plant-<plant> for the run's and the press's plants), reverted, the tree checked
# clean, and the build kept until its last engine's leg (PLANT_ENGINES; the WebKit leg deletes it, or the Chromium leg
# where the plant has no WebKit leg). `tip-<plant>` reads the same cells on the one build (dist-m10, wdist-m11m). Each
# engine's cells run in one guarded run that serves the build on 5592 (m11/serve11.sh), Chromium with --cpu-cores 0;
# WebKit under `--exclusive webkit`, or plain guarded inside a wkbatch11m.py lock (WK_HELD=1). Unit plants run their
# vitest file on the tree with the plant applied. Log: logs/m11m-plant-<plant>[.webkit].txt; rows rows/m11m-plant-<plant>/.
set -u
H="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; export CLEAN_REF="${CLEAN_REF:-$(cat /Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree/.s13-ref)}"; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
P="$1"; K="${P#tip-}"; S="$P"; case "$P" in tip-*) S=tip;; esac; ENGINES="${PLANT_ENGINES:-chromium webkit}"; PL="$H/m14m/plant14m.py"; export PLANTPY="$PL"; export PYTHONDONTWRITEBYTECODE=1
X="${PLANT_X:-m14m}"
# RU-381: every node of the plant's runs preloads m14/gpu.cjs (the flags and the renderer string on Chromium)
export NODE_OPTIONS="--require $H/m14/gpu.cjs" GPU14_LOG="$H/../logs/m14/renderer.log"
ENDS_H="form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"
if [ "$ENGINES" = webkit ]; then log="$L/$X-plant-$P.webkit.txt"; else log="$L/$X-plant-$P.txt"; fi; tmp="$log.part"
has() { case " $ENGINES " in *" $1 "*) return 0;; esac; return 1; }
kind() { case "$1" in s13-mark|s13-cast|ru346-window|ru346-ghosts|ru324-capinherit|ru324-nomin|ru324-nomin2|s14-capcorner|ru224-keep|ru224-even|ru238-onefr|ru239-stand|ru239-settle|ru222-nohold|ru195-contains|ru297-second|ru297-capscale|ru260-arms|s12-coarse|s12-noshed|s12-floatend|s12-typeall|ru311-mixtokens) echo wpage;; *) echo demo;; esac; }
wcells() { case "$1" in
  ru224-keep|ru224-even) echo "ends";; ru238-onefr) echo "rmrun";; ru239-stand) echo "tab";; ru239-settle) echo "pressmenu";;
  ru222-nohold) echo "pressglide,press";; ru195-contains) echo "shadowpress";;
  s12-coarse|s12-noshed) echo "ends";; ru297-second) echo "second";; ru297-capscale) echo "capsule";; ru260-arms) echo "arms";;
  s12-floatend|ru311-mixtokens) echo "edge";; s12-typeall) echo "asa";;
  s13-mark) echo "runmark";; s13-cast) echo "band";; ru346-window|ru346-ghosts) echo "ends4";; ru324-capinherit|s14-capcorner) echo "capcorner";; ru324-nomin) echo "pillhost";; ru324-nomin2) echo "pillhost2";; esac; }
lastleg() { case "$1" in g12-scale|g13-safe|s7-nogate|ru201-inset|ru195-hasempty|g11-rest|s12-rects) echo chromium;; *) echo webkit;; esac; }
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
  ru211-floor) echo "p3-seat-long-coarse p11-seat-long-key";; ru210-nodip) echo "p3-seatset-rm p3-seatset-fine";;
  ru190-snap) echo "p3-fold-wide-coarse p10-edge-fine";; ru209-nohold) echo "p3-swap-color-fine p3-swap-return-15 p3-seatset-fine p3-region-fine";;
  ru208-nofresh) echo "p3-region-fine p3-fold-outlet-fine";;
  ru273-squaremark|ru273-squarefill) echo "p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-fold-seat-coarse";;
  ru314-late) echo "p3-swap-xf-coarse p3-swap-xf-fine";; ru275-late) echo "p3-rev-fold-50-ptr p3-rev-unfold-50-out p3-rev-fold-25-press";;
  ru293-g4all) echo p3-seat-long-coarse;; s14-face) echo "p3-rev-fold-25-ptr p3-rev-fold-25-press p3-rev-unfold-25-out p3-rev-unfold-25-esc p3-rev-fold-50-ptr p3-rev-unfold-50-out";; s13-route) echo "p10-seatset184-fine p10-seatset184-coarse";; ru337-lane4) echo "p3-fold-many-c360 p5-many-lift-fine p3-seat-long-coarse";;
  ru339-xlate1|ru339-xlate2) echo "p3-swap-xf-fine p3-swap-xf-coarse p3-swap-xf-dark";; ru213-cross|s12-crossbefore) echo "p3-fold-pill-fine p9-tallrow-fine";;
  s12-regionslate) echo "p9-persist-fine p3-region-fine p3-fold-outlet-fine";;
  s12-oneframe|ru238-onefr) echo "p3-fold-pill-rm p3-swap-xf-rm p3-swap-layers-rm p3-seatset-rm";;
  s12-legcross|s12-halt) echo "p3-seat-long-coarse p11-seat-long-key";;
  *) echo "";; esac; }
side_cmd() { local E="$2"; case "$1" in
  g1-linger) echo "node m14/h1_14.mjs 5594 m10-plant-g1-linger --engine $E --only k";;
  g1-afterseat) echo "node m14/h1_14.mjs 5594 m10-plant-g1-afterseat --engine $E --only k2";;
  g1-presshold) echo "node m14/h1_14.mjs 5594 m10-plant-g1-presshold --engine $E --only finger";;
  g8-nohold) echo "node m14/h1_14.mjs 5594 m10-plant-g8-nohold --engine $E --only menu";;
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
  s1-facepad) echo "node m9/face9.mjs 5594 m10-plant-$1 --engine $E";;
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
  ru190-ends12) echo "node m11/cells11.mjs 5594 m10-plant-ru190-ends12 --engine $E --only conc";;
  ru237-ignore) echo "node m11/cells11.mjs 5594 m10-plant-ru237-ignore --engine $E --only gregg,conc";;
  ind-flush) echo "node m11/cells11.mjs 5594 m10-plant-ind-flush --engine $E --only indic,indscale,drawer";;
  hc3) echo "node m11/cells11.mjs 5594 m10-plant-hc3 --engine $E --only toolbar";;
  ru194-atrest) echo "node m11/cells11.mjs 5594 m10-plant-ru194-atrest --engine $E --only toolbar";;
  ru213-cross) echo "node m10/corner10.mjs 5594 5594 m10-plant-ru213-cross --engine $E";;
  ru198-tab0|ru190-o427) echo "node m10/cells10.mjs 5594 m10-plant-$1 --engine $E --only o427";;
  ru201-inset) [ "$E" = chromium ] && echo "node m11/band11.mjs 5594 m10-plant-ru201-inset";;
  ru190-segpress) echo "node m9/ink9.mjs 5594 m10-plant-ru190-segpress --engine $E --pages nav,dials --grounds field --base ../logs/m8-ink-base.$E.json";;
  ru190-platedock) echo "node m10/cause10.mjs 5594 m10-plant-ru190-platedock --engine $E --only atlas";;
  dwell-half) echo "node m14/h1_14.mjs 5594 m10-plant-dwell-half --engine $E --only k; node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only waits";;
  ha3pitch) echo "node m11/cells11.mjs 5594 m10-plant-ha3pitch --engine $E --only hasym";;
  facerule) echo "node m11/face11.mjs 5594 m10-plant-facerule --engine $E";;
  films-held) echo "node m11/cells11.mjs 5594 m10-plant-films-held-exp --engine $E --only films --q '&lift=expanded'; node m11/cells11.mjs 5594 m10-plant-films-held --engine $E --only films";;
  ru195-hasempty) [ "$E" = chromium ] && echo "node m11/cells11.mjs 5594 m10-plant-ru195-hasempty --engine $E --only insert";;
  ru255-noportal|g8-nohold+ru255-noportal) echo "node m14/h1_14.mjs 5594 m10-plant-$1 --engine $E --only menu";;
  ru257-margin) echo "node m12/cells12.mjs 5594 m10-plant-$1 --engine $E --only popnb";;
  ru291-lf14) echo "node m13/hasym13.mjs 5594 @@-plant-$1 --engine $E";;
  ru209-nohold) echo "node m12/cells12.mjs 5594 m10-plant-$1-vpane --engine $E --only vpane; node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only vpane";;
  ru293-ru140all) echo "node m9m/atlashead.mjs 5594 m10-plant-$1 --engine $E; node m9/face9.mjs 5594 m10-plant-$1 --engine $E";;
  s12-facesunset) echo "node m12m/corner12m.mjs 5594 5594 m10-plant-$1 --engine $E --only w-xf:assets,w-xf:layers,w-xf:type,w-xf:media,w-twoline,w-tallrow";;
  s12-crossbefore|ru213-cross) echo "node m12m/corner12m.mjs 5594 5594 m10-plant-$1 --engine $E --only w-tallrow,w-twoline,w-speedtest";;
  s12-tabclip|ru214-2pct) echo "node m12/p443.mjs steps 5594 ../logs/m12m-plant-$1.p443.$E.json --engine $E";;
  s12-heldall) echo "node m12/pwords12.mjs 5594 m12m-plant-$1 ../logs/m12m-plant-$1.pwords.$E.json --engine $E";;
  s12-rects) [ "$E" = chromium ] && echo "node m10/cost10.mjs 5594 m12m-plant-$1 --cells w-pill,w-flow --reps 1";;
  s13-b) echo "node s13/q29.mjs 5594 ../logs/@@-plant-$1.q29.$E --engine $E --only q29 --label proto --w 1440 --open hover";;
  s13-relay|ru342-floor|ru342-dock) echo "node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only relay";;
  s13-edge) echo "node m14/edge14.mjs 5594 ../logs/@@-plant-$1.edge.$E.json --engine $E --light 72 --dark 76; node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only edge";;
  edge-oldsel) echo "node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only edge";;
  s13-segstrike) echo "node s13/edge.mjs 5594 ../logs/@@-plant-$1.edge.$E.json --engine $E";;
  s13-clock) echo "node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only clock";;
  s13-forced) echo "node s13/forced.mjs 5594 ../logs/@@-plant-$1.forced.$E.json --engine $E";;
  s13-waits) echo "node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only waits; node s13/waits.mjs 5594 ../logs/@@-plant-$1.waits.$E.json --engine $E";;
  ru324-circle|ru324-literal|ru324-cardpill) echo "node s13/cells13.mjs 5594 @@-plant-$1 --engine $E --only corners";;
  s14-reread) echo "node s13/q29.mjs 5594 ../logs/@@-plant-$1.q29-1440-hover.$E --engine $E --only q29 --label proto --w 1440 --open hover; node s13/q29.mjs 5594 ../logs/@@-plant-$1.q29-1440-press.$E --engine $E --only q29 --label proto --w 1440 --open press";;
  s14-lists) echo "node s14/edgeclock.mjs 5594 ../logs/@@-plant-$1.edgeclock.$E.json --engine $E";;
  s14-darkstep) echo "node m14m/fivey14m.mjs 5594 ../logs/@@-plant-$1.fivey.$E.json --engine $E --takes 1 --steps build; node m14/edge14.mjs 5594 ../logs/@@-plant-$1.edge.$E.json --engine $E --light 72 --dark 76";;
  s14-mark) echo "node m14/hasym14.mjs 5594 @@-plant-$1 --engine $E; node m14/hasym14.mjs 5594 @@-plant-$1 --engine $E --variant scale; node m14/hasym14.mjs 5594 @@-plant-$1 --engine $E --variant press; node m14/hasym14.mjs 5594 @@-plant-$1 --engine $E --variant bloom";;
  s14-toggle) [ "$E" = chromium ] && G4=field,flat,grid,daraksha || G4=field,flat; echo "node m9/ink9.mjs 5594 @@-plant-$1-tog --engine $E --pages nav,chrome,rail --grounds $G4 --label tog; node m14/themebtn14.mjs 5594 ../logs/@@-plant-$1.themebtn.$E.json --engine $E";;
  s14-format) echo "node m14/owner14m.mjs 5594 ../logs/@@-plant-$1-own --engine $E --label m13 --only q23";;
  ru422-nostale) echo "node m14/resize14.mjs 5594 $1 ../logs/@@-plant-$1.resize.$E.json --engine $E";;
  *) echo "";; esac; }
unit_cmd() { case "$1" in
  s13-forced) echo "tests/gates/orphan-css-partial.test.ts";;
  g1-lift|g1-presshold|g1-frompress) echo "tests/components/custom/dock/GlassDock.posture.test.ts -t G-1";;
  mark) echo "tests/components/custom/dock/GlassDock.run-mark.test.ts";;
  hc6) echo "tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts";;
  s14-landing) echo "tests/composables/motion/useSelectionIndicator.layout-measure.test.ts tests/composables/motion/useSelectionIndicator.first-placement.test.ts";;
  s14-long) echo "tests/components/custom/dock/GlassDock.click-integrity.test.ts";;
  g14-rmclock) echo "tests/components/custom/dock/GlassDock.motion-parity.test.ts";;
  *) echo "";; esac; }
judge() { local F; F=$(ls "$R/$X-plant-$P"/*.rows.json 2>/dev/null); [ -z "$F" ] && return; case "$K" in
  g2-clock|g10-rm|g2-laneinset|g2-nocut|g2-facehalf) for E in chromium webkit; do echo "-- judge8 $E"; node "$H/m12/judge12.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done;;
  g2-step|g9-scope|g9-three) for E in chromium webkit; do echo "-- op9 $E"; node "$H/m9/op9.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done;;
  g4-snap2) node "$H/m3/seat4.mjs" $F; node "$H/m12/read12.mjs" $F;;
  g4-scroll) python3 "$H/m13/g4dest13.py" $F; node "$H/m3/seat4.mjs" $F; node "$H/m12/read12.mjs" $F; node "$H/m10/law10.mjs" --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $F;;
  g2-room) node "$H/m12/read12.mjs" $F; node "$H/m12/judge12.mjs" $F;;
  g4-ghost|s6-words|fill1|ru210-nodip) node "$H/m10/ink10.mjs" $F; node "$H/m12/read12.mjs" $F;;
  ru211-floor) node "$H/m10/law10.mjs" --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $F;;
  ru190-snap) node "$H/m10/law10.mjs" --q plate.l,plate.r $F;;
  ru208-nofresh|ru209-nohold) node "$H/m12/judge12.mjs" $F; node "$H/m10/ink10.mjs" $F;;
  g6-flow) node "$H/m7/g6c.mjs" $F;;
  g6-overflow) node "$H/m7/g6c.mjs" $(ls "$R/$X-plant-$P"/p4-*.rows.json); node "$H/m9/g6d.mjs" $(ls "$R/$X-plant-$P"/p9-press-*.rows.json);;
  s6-nogate) node "$H/m9/g6d.mjs" $F;;
  g2-curve) node "$H/m12/read12.mjs" $F; node "$H/m9/corner9.mjs" $F;;
  g2-lane) node "$H/m10/lane10.mjs" $F;;
  hc3) node "$H/m10/edge10.mjs" $F;;
  cand-ru143) node "$H/m10/law10.mjs" --q plate.l,plate.r,persistent.x,pend.x $F;;
  ru273-squaremark|ru273-squarefill) node "$H/m12/read12.mjs" $F;;
  ru314-late) node "$H/m12/judge12.mjs" $F;;
  g3-hold) for E in chromium webkit; do echo "-- judge12 $E"; node "$H/m12/judge12.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done; python3 -I "$H/m14/face14.py" $F;;
  ru275-late) for E in chromium webkit; do echo "-- judge12 $E"; node "$H/m12/judge12.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done; node "$H/m12/read12.mjs" $F; python3 -I "$H/m14/face14.py" $F;;
  ru213-cross|s12-crossbefore|s12-oneframe|ru238-onefr|s12-legcross|s12-halt) for E in chromium webkit; do echo "-- judge12 $E"; node "$H/m12/judge12.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done; node "$H/m12/read12.mjs" $F;;
  s12-regionslate) node "$H/m10/lane10.mjs" $F; node "$H/m12/judge12.mjs" $F;;
  s13-route) python3 "$H/m13/route13.py" $F; python3 -I "$H/m14/seatset14.py" $F;;
  s14-face) python3 -I "$H/m14/face14.py" $F;;
  ru337-lane4) for E in chromium webkit; do echo "-- judge13 $E"; node "$H/m13/judge13.mjs" $(ls "$R/$X-plant-$P"/*.$E.*.rows.json 2>/dev/null); done;;
  ru339-xlate1|ru339-xlate2) python3 -I "$H/m14/turn14.py" $F;;
  ru293-g4all) python3 "$H/m13/g4dest13.py" $F; node "$H/m3/seat4.mjs" $F; node "$H/m12/read12.mjs" $F; node "$H/m10/law10.mjs" --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $F;;
  *) node "$H/m12/read12.mjs" $F;;
  esac; }
scen() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; echo "MISSING-$1"; }
revert() { if [ "$S" != tip ]; then python3 "$PL" "$T" "$S" revert >> "$tmp" 2>&1; fi; }
trap revert EXIT INT TERM
KD=$(kind "$K")
echo "== $P [$ENGINES] page $KD $(date '+%F %T') (load $(sysctl -n vm.loadavg))" > "$tmp"
python3 "$PL" "$T" any revert 2>&1 | grep -v "nothing applied" | sed "s/^/-- a plant left applied: /" >> "$tmp"
[ "$S" = tip ] || python3 "$PL" "$T" "$S" check >> "$tmp" 2>&1 || { echo "plant site not on the tip" >> "$tmp"; mv "$tmp" "$log"; trap - EXIT; exit 0; }
if [ "$P" = g12-scale ]; then
  echo "-- the tree's src" >> "$tmp"; G12_TREE="$T" node "$H/pm/g12.mjs" >> "$tmp" 2>&1
  python3 "$PL" "$T" "$P" apply >> "$tmp" 2>&1
  echo "-- under the plant" >> "$tmp"; G12_TREE="$T" node "$H/pm/g12.mjs" >> "$tmp" 2>&1
  revert; python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1 || { mv "$tmp" "$log"; exit 3; }
  echo "== done $(date '+%F %T')" >> "$tmp"; mv "$tmp" "$log"; exit 0
fi
u=""; has chromium && u=$(unit_cmd "$K")
if [ -n "$u" ]; then
  [ "$S" = tip ] || python3 "$PL" "$T" "$S" apply >> "$tmp" 2>&1 || { echo "apply failed" >> "$tmp"; mv "$tmp" "$log"; exit 0; }
  (cd "$T" && $G --light --timeout 15 -- node_modules/.bin/vitest run $u --maxWorkers=2 --reporter=verbose 2>&1 | grep -E "✓|×|✗|FAIL|Tests |Test Files|AssertionError|expected" | head -60) >> "$tmp" 2>&1; echo "unit rc=$?" >> "$tmp"
  revert
fi
if [ "$S" = tip ]; then DIST=dist-s13; WD="$T/wdist-s13"
else
  DIST=dist-plant13; WD="$T/wdist-plant13"
  t0b=$(date +%s)
  if [ "$KD" = demo ]; then bash "$H/m14/build14m.sh" demo "$K" plant13 >> "$tmp" 2>&1; brc=$?; OD="$T/dist-plant13"
  else bash "$H/m14/build14m.sh" wpage "$K" plant13 >> "$tmp" 2>&1; brc=$?; OD="$T/wdist-plant13"; fi
  echo "build rc=$brc" >> "$tmp"
  st="$(cat "$OD/plant14.txt" 2>/dev/null)"; sn="$(echo "$st" | awk '{print $2}')"; ss="$(echo "$st" | awk '{print $3}')"
  # the resumed measure (2026-12-23): a build the guard refused is a refusal of the item, so the queue stops on it
  if [ "$brc" = 75 ]; then echo "guard REFUSED (the build)" >> "$tmp"; CLEAN_REF="$CLEAN_REF" python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1; mv "$tmp" "$log"; trap - EXIT; exit 75; fi
  if [ "$brc" != 0 ] || [ "$sn" != "$K" ] || [ -z "$ss" ] || [ "$ss" -lt "$t0b" ]; then
    echo "NOT READ: the build of $K did not finish (rc $brc; its stamp reads '${st:-none}', built from $t0b), so no cell reads it (RU-401)" >> "$tmp"
    CLEAN_REF="$CLEAN_REF" python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1; mv "$tmp" "$log"; trap - EXIT; exit 0
  fi
  echo "the build's stamp: $st" >> "$tmp"
  CLEAN_REF="$CLEAN_REF" python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1 || { echo "TREE NOT CLEAN after the build of $K" >> "$tmp"; mv "$tmp" "$log"; exit 3; }
fi
cells="${PLANT_CELLS:-$(probe_cells "$K")}"; RO="${R:?}/$X-plant-${P:?}"; mkdir -p "$RO"
for E in $ENGINES; do
  cmd=""
  if [ "$KD" = wpage ]; then
    wc=$(wcells "$K")
    case "$wc" in
      ends) cmd="node m12/ends12.mjs $E st=$WD ../logs/$X-plant-$P.ends.$E.json '$ENDS_H'; node m12/leftover12.mjs $E st=$WD ../logs/$X-plant-$P.leftover.$E.json";;
      second) cmd="node m12/second12.mjs $E st=$WD ../logs/$X-plant-$P.second.$E.json";;
      capsule) cmd="node m12/inv12.mjs $E st=$WD ../logs/$X-plant-$P.inv12.$E.json --only capsule";;
      arms) cmd="node m12/armsread.mjs $E st=$WD; CORNER_FORMS=pill,rounded,card node m11/inv11.mjs $E st=$WD ../logs/$X-plant-$P.inv.$E.json --only corner";;
      edge|asa) cmd="node m12/cellsw12.mjs $E st=$WD ../logs/$X-plant-$P.cellsw.$E.json --only $wc";;
      runmark) cmd="node m13/runmark13.mjs $E $WD $P ../logs/$X-plant-$P.runmark.$E.json";;
      band) cmd="node m13/band13.mjs $E $WD $P ../logs/$X-plant-$P.band.$E.json";;
      ends4) cmd="node m12/ends12.mjs $E st=$WD ../logs/$X-plant-$P.ends4.$E.json 'form=phone,width=390,capn=2,scheme=light,dpr=1|form=phone,width=360,capn=2,scheme=light,dpr=1|form=site,width=1000,capn=2,scheme=light,dpr=1|form=site,width=1440,capn=2,scheme=light,dpr=1'";;
      capcorner|pillhost) cmd="node m13/inv13.mjs $E st=$WD ../logs/$X-plant-$P.inv13.$E.json --only $wc"; [ "$wc" = capcorner ] && cmd="$cmd; node m14/capwhy14.mjs $E $WD ../logs/$X-plant-$P.capwhy.$E.json";;
      pillhost2) cmd="node m14/pillhost14.mjs $E $P=$WD ../logs/$X-plant-$P.pillhost.$E.json";;
      *) cmd="node m11/inv11.mjs $E st=$WD ../logs/$X-plant-$P.inv.$E.json --only $wc";;
    esac
  else
    for c in $cells; do cmd="${cmd:+$cmd; }node ${PROBE:-m12/probe12.mjs} $W dock-wi8 $(scen $c) --port 5592 --engine $E --out ../rows/$X-plant-$P --no-strip 2>&1 | cut -c1-200"; done
    s=$(side_cmd "$K" "$E" | sed "s/m10-plant-$K /@@-plant-$P /g; s/m10-plant-$K-/@@-plant-$P-/g; s/m10-$K /@@-$P /g; s/ m10-plant-/ @@-plant-/g; s/LOG_TAG=m10-/LOG_TAG=@@-/g; s/@@/$X/g; s/5594/5592/g"); [ -n "$s" ] && cmd="${cmd:+$cmd; }$s"
  fi
  [ -z "$cmd" ] && continue
  if [ "$KD" = demo ]; then printf '%s\n' "$cmd" > "$tmp.cmd"; cmd="bash m12/serve12.sh $T $DIST 5592 -- sh $tmp.cmd"; fi
  echo "-- $E $(date '+%T') (load $(sysctl -n vm.loadavg))" >> "$tmp"
  if [ "$E" = webkit ] && [ "${WK_HELD:-0}" = 1 ]; then (cd "$H" && $G --timeout 45 -- "$H/m10/at10.sh" "m12m-plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1
  elif [ "$E" = webkit ]; then (cd "$H" && $G --exclusive webkit --timeout 45 -- "$H/m10/at10.sh" "m12m-plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1
  else (cd "$H" && $G --timeout 45 --cpu-cores 0 -- "$H/m10/at10.sh" "m12m-plant-$P.$E" sh -c "$cmd") >> "$tmp" 2>&1; fi
  rc=$?; echo "$E rc=$rc" >> "$tmp"; [ -f "$tmp.cmd" ] && mv "$tmp.cmd" "$tmp.cmd.done"
  [ $rc = 75 ] && { echo "guard REFUSED" >> "$tmp"; revert; mv "$tmp" "$log"; exit 75; }
done
revert
python3 "$H/pm/clean.py" "$T" >> "$tmp" 2>&1 || { echo "TREE NOT CLEAN after $P" >> "$tmp"; mv "$tmp" "$log"; exit 3; }
[ -n "$cells" ] && [ "$KD" = demo ] && { echo "-- judge" >> "$tmp"; (cd "$H" && judge) >> "$tmp" 2>&1; }
has webkit && ls "$RO"/*.webkit.*.rows.json >/dev/null 2>&1 && { echo "-- the WebKit row clock (RU-196: printed, judged by class)" >> "$tmp"; node "$H/m10/clock10.mjs" $(ls "$RO"/*.webkit.*.rows.json) >> "$tmp" 2>&1; }
has webkit && for f in "$RO"/*.rows.json; do [ -f "$f" ] && gzip -f "$f"; done
case "$K" in s14-reread) echo "-- B's continuity (RU-384 as amended M13-1)" >> "$tmp"; python3 -I "$H/m14/cont14.py" "$H/../logs/$X-plant-$P".q29-*/owner13.*.json >> "$tmp" 2>&1;; ru422-nostale) echo "-- the resize witness (RU-422)" >> "$tmp"; python3 -I "$H/m14/cont14.py" "$H/../logs/$X-plant-$P".resize.*.json >> "$tmp" 2>&1;; s14-toggle) echo "-- the toggle's face (RU-393)" >> "$tmp"; python3 -I "$H/m14/toggle14.py" "$H/../logs"/m9-ink-$X-plant-$P-tog.*.json >> "$tmp" 2>&1;; esac
# RU-383: the segment's press is judged on ink9's press rows (m14/segpress14.py), the plant against the tip's same cells
if [ "$K" = ru190-segpress ]; then echo "-- the segment's press on ink9's press rows (RU-383)" >> "$tmp"; for E in $ENGINES; do f="$H/../logs/m9-ink-$X-plant-$P.$E.json"; [ "$S" = tip ] || f="$H/../logs/m9-ink-$X-plant-$P.$E.json"; python3 -I "$H/m14/segpress14.py" "$P=$f" >> "$tmp" 2>&1; done; fi
echo "== done $(date '+%F %T')" >> "$tmp"
mv "$tmp" "$log"
