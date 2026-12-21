#!/usr/bin/env bash
# analyse14m.sh: MEASURE-14 part M, m13m/analyse13m.sh on rows/m14m with the fourteenth's judges added (G-3 by role, the seat-set route, B's continuity, the resize witness, the toggle's face, G-10 at equal t, the segment's press). analyse13m.sh: MEASURE-13 part M, analyse12m.sh on rows/m14m with judge13 (RULINGS-12) in judge12's place, and the thirteenth's judges after:
# turn13 on the five swap takes, route13 on the 184 px route, g4dest13, rmedge13, capplate13, lead13m (hard cell 5 from the rows),
# bites13 over the plant logs. Its header: analyse12m.sh: MEASURE-12 part M, analyse11m.sh on rows/m12m with judge12 and read12 (RULINGS-11), and turn12m on the five swap takes. analyse11m.sh: MEASURE-11 part M, m10m/analyse10m.sh on rows/m11m with judge11m (judge8 restated: RU-208, RU-209, the fade at its rest) and clock11 printed beside clock10; no row is void (RU-196). analyse10m.sh: MEASURE-10 part M, the probes' judges on rows/m11m in each engine (no browser). m9m/analysem.sh's set
# (pm/analyse.sh: judge8, gates4, seat4, read2, read6, g6c, words7, the overlay, the load-void list; g6d on the press
# cell; corner9 printed beside corner10's cells; op9 on the fold rows; the return run twenty times, by r30m), then the
# tenth's: law10 on the ride, w-kf's edge (Play still), the seat-set glide (one widened to 184 px), the folds that read
# hard cell 4, the reach (hard cell 5); ink10's overlap and held clauses; lane10's lane corner; edge10's fixed edge (hard
# cell 3 and WebKit's edge jump); clock10's row clock on every WebKit rows file. WebKit cells whose rows came over 12 ms
# apart were renamed `.rows-void-*` by m10/wkbatch10.py (RU-150): they are judged here too, printed apart, never counted.
# Logs: logs/m10m-*-<engine>.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; R="$H/../rows/m14m"; L="$H/../logs"
cd "$H"
# rf <scenario-glob> <engine>: a cell's rows, its void WebKit rows included (printed apart in the file names)
rf() { ls "$R"/$1.wi8.$2.*.rows.json* "$R"/$1.wi8.$2.*.rows-void-*.json* 2>/dev/null; }
for E in chromium webkit; do
  ls "$R"/*.wi8.$E.*.json* > /dev/null 2>&1 || { echo "no rows for $E"; continue; }
  ls "$R"/*.wi8.$E.*.rows.json* > /dev/null 2>&1 && m13m/analyse13m-pm.sh "$E" m14m m14m > /dev/null 2>&1
  {
    echo "# MEASURE-10 part M judges, $E, rows/m12m, $(date '+%F %T'). A file named .rows-void-<ms>ms is a WebKit cell void by RU-150: printed, not counted."
    if [ "$E" = webkit ]; then V=$(ls "$R"/p[3456]-*.wi8.webkit.*.rows-void-*.json* 2>/dev/null | grep -vE -- "/p[3456]-seat-|-overlay-|/p6-"); [ -n "$V" ] && { echo "== judge8 on the void cells"; node m13/judge13.mjs $V; echo "== read6 on the void cells"; node m6/read6.mjs $(ls "$R"/*.wi8.webkit.*.rows-void-*.json*); }; fi
    F=$(rf p9-press-fine $E); [ -n "$F" ] && { echo "== hard cell 5, the press (g6d)"; node m9/g6d.mjs $F; }
    F=$(rf p9-persist-fine $E); [ -n "$F" ] && { echo "== the ride: p9-persist-fine"; node m10/law10.mjs --q plate.l,plate.r,persistent.x,pend.x $F; }
    F=$(rf p10-kfedge-fine $E); [ -n "$F" ] && { echo "== w-kf's edge: p10-kfedge-fine"; node m10/law10.mjs --q plate.l,plate.r --still play.x $F; }
    for s in p3-seatset-fine p3-seatset-coarse p3-seatset-rm p10-seatset184-fine p10-seatset184-coarse; do
      F=$(rf $s $E); [ -n "$F" ] && { echo "== the seat-set glide: $s"; node m10/law10.mjs --q plate.l,plate.r $F; node m10/ink10.mjs $F; }
    done
    for s in p3-fold-wide-coarse p3-fold-wide-dark p10-edge-fine p10-edge-390 p3-region-fine; do F=$(rf $s $E); [ -n "$F" ] && { echo "== hard cell 4 on the fold: $s"; node m10/law10.mjs --q plate.l,plate.r $F; }; done
    for s in p10-edge-fine p10-edge-390; do F=$(rf $s $E); [ -n "$F" ] && { echo "== hard cell 3, the fixed edge: $s"; node m10/edge10.mjs $F; }; done
    F=$(rf p3-seat-long-coarse $E); [ -n "$F" ] && { echo "== hard cell 5, the reach"; node m10/law10.mjs --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $F; }
    for s in p6-words-fine p10-curword-fine; do F=$(rf $s $E); [ -n "$F" ] && { echo "== ink overlap and the held carriage: $s"; node m10/ink10.mjs $F; }; done
    F="$(rf p9-persist-fine $E) $(rf p3-region-fine $E)"; [ -n "${F// /}" ] && { echo "== the lane corner (lane10)"; node m10/lane10.mjs $F; }
    F=$(for s in p9-tall-fine p9-tall-dark p3-swap-layers-fine p3-fold-flow-fine p3-swap-xf-fine p3-fold-vert-fine p3-fold-rail-fine p9-tallrow-fine p3-fold-pill-fine; do rf $s $E; done); [ -n "$F" ] && { echo "== corner9 (printed beside corner10's cells)"; node m9/corner9.mjs $F; }
    F=$( { rf 'p3-fold-*' $E; rf 'p3-swap-*' $E; rf p9-tiers-fine $E; } | grep -v -- '-rm\.'); [ -n "$F" ] && { echo "== op9"; node m9/op9.mjs $F; }
    [ "$E" = webkit ] && { echo "== the row clock (RU-150)"; node m10/clock10.mjs "$R"; echo "== clock11 (RU-196: the classes)"; node m11/clock11.mjs "$R"; }
  } > "$L/m14m-thirteenth-$E.txt" 2>&1
done
node m9m/r30m.mjs ../rows/m14m-r30 > "$L/m14m-r30m.txt" 2>&1
python3 -I m14/turn14.py ../rows/m14m-turn/take*/*.rows.json* > "$L/m14m/turn14.txt" 2>&1
python3 m13/route13.py ../rows/m14m-route/take*/*.rows.json* > "$L/m14m/route.txt" 2>&1
python3 m13/g4dest13.py $(ls "$R"/p3-seat-long-coarse.wi8.*.rows.json* "$R"/p3-seat-coarse.wi8.*.rows.json* 2>/dev/null) > "$L/m14m/g4dest.txt" 2>&1
python3 m13/rmedge13.py $(ls "$R"/*-rm.wi8.*.rows.json* 2>/dev/null) > "$L/m14m/rmedge.txt" 2>&1
python3 m13/capplate13.py $(ls "$R"/p5-many-lift-fine.wi8.*.rows.json* 2>/dev/null) > "$L/m14m/capplate.txt" 2>&1
python3 m14m/lead13m.py $(ls ../rows/m14m-leg/take*/*.rows.json* "$R"/p3-seat-long-coarse.wi8.*.rows.json* 2>/dev/null) > "$L/m14m/lead.txt" 2>&1
python3 s12/leg12.py $(ls ../rows/m14m-leg/take*/*.rows.json* 2>/dev/null) > "$L/m14m/leg.txt" 2>&1

O="$L/m14m"; R14=../rows/m14m
python3 -I m14/face14.py $(for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do ls $R14/$s.wi8.*.rows.json* 2>/dev/null; done) > "$O/face14.txt" 2>&1
python3 -I m14/seatset14.py $(ls $R14/p3-seatset-fine.wi8.*.rows.json* $R14/p3-seatset-coarse.wi8.*.rows.json* ../rows/m14m-route/take*/*.rows.json* 2>/dev/null) > "$O/seatset14.txt" 2>&1
python3 -I m14/cont14.py "$O"/q29-*/owner13.*.json > "$O/q29-cont.txt" 2>&1
python3 -I m14/cont14.py "$L"/m14/rails-m14m.*.json > "$O/rails-cont.txt" 2>&1
python3 -I m14/cont14.py "$O"/resize.tip.*.json > "$O/resize-cont.txt" 2>&1
python3 -I m14/toggle14.py "$L"/m9-ink-m14m-tog.*.json > "$O/toggle14.txt" 2>&1
python3 -I m14/g10cmp14.py "$O/g10t.chromium.json" "$O/g10t.webkit.json" > "$O/g10cmp.txt" 2>&1
python3 -I m14/segpress14.py tip="$L/m9-ink-m14m-segpress.chromium.json" tip="$L/m9-ink-m14m-segpress.webkit.json" > "$O/segpress14.txt" 2>&1
echo analysed
