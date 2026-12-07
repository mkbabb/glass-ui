#!/usr/bin/env bash
# h8-judge.sh <engine>: MEASURE-10 H8, the judges on the build's rows (no browser), into logs/m10-h8-judge.<engine>.txt.
# WebKit rows come 16 to 17 ms apart and are void by RU-150: printed, not counted (their files say so in their names).
#   ride (RU-143, RU-144)       p9-persist-fine: law 7 and hard cell 4 on the plate's edges and the regions
#   w-kfedge (RU-144)           p10-kfedge-fine: the same, with Play still (--still play.x)
#   seat-set glide (RU-161)     p3-seatset-fine, -coarse, -rm, p10-seatset184-fine, -coarse: law 7 and hard cell 4 on
#                               the plate's edges; ink10's overlap and held clauses (RU-147, RU-149); read6 beside
#   hard cell 4 on the fold     p3-fold-wide-coarse, p3-fold-wide-dark, p10-edge-fine, p10-edge-390 (rows/m10-h7)
#   hard cell 5                 p9-press-fine: g6d (the press); p3-seat-long-coarse: law 7 on each seat's x (the reach)
set -u; cd "$(dirname "$0")/../.."; E="$1"; R=../rows; out=../logs/m10-h8-judge.$E.txt
rows() { ls $R/$1/$2.wi8.$E.*.json* 2>/dev/null; }
{
echo "# MEASURE-10 H8 judges, $E, $(date '+%F %T')"
for s in p9-persist-fine; do echo "== ride: $s"; for f in $(rows m10-h8 $s); do echo "-- $(basename $f)"; node m10/law10.mjs --q plate.l,plate.r,persistent.x,pend.x $f; done; done
for s in p10-kfedge-fine; do echo "== w-kfedge: $s"; for f in $(rows m10-h8 $s); do echo "-- $(basename $f)"; node m10/law10.mjs --q plate.l,plate.r --still play.x $f; done; done
for s in p3-seatset-fine p3-seatset-coarse p3-seatset-rm p10-seatset184-fine p10-seatset184-coarse; do
  echo "== seat-set glide: $s"; for f in $(rows m10-h8 $s); do echo "-- $(basename $f)"; node m10/law10.mjs --q plate.l,plate.r $f; node m10/ink10.mjs $f; node m6/read6.mjs $f; done
done
for s in p3-fold-wide-coarse p3-fold-wide-dark p10-edge-fine p10-edge-390; do echo "== hard cell 4 on the fold: $s"; for f in $(rows m10-h7 $s); do echo "-- $(basename $f)"; node m10/law10.mjs --q plate.l,plate.r $f; done; done
for s in p9-press-fine; do echo "== hard cell 5, the press: $s"; for f in $(rows m10-h8 $s); do echo "-- $(basename $f)"; node m9/g6d.mjs $f; done; done
for s in p3-seat-long-coarse; do echo "== hard cell 5, the reach: $s"; for f in $(rows m10-h8 $s); do echo "-- $(basename $f)"; node m10/law10.mjs --q seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x $f; done; done
} > $out 2>&1
echo "wrote $out ($(wc -l < $out) lines)"
