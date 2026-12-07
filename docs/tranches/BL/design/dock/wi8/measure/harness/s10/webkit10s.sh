#!/usr/bin/env bash
# webkit10s.sh <tag>: the tenth pass's source seat, the WebKit batch on the final tip (5591), WebKit build 2287, each run
# under `guarded --exclusive webkit` by law10s.sh and cells10s.sh. Law 7 and hard cell 4 on law10s's default cells with
# p3-region-fine added (S2, S7), then the S items' cells, the folded faces, the mark and the segment's cause (S1, S3 to
# S7). The judges on the WebKit rows after (read6, judge8, edge10) are node only. Start and end lines in logs/s10-q.log.
set -u; cd "$(dirname "$0")/.."; TAG="$1"
echo "$(date '+%F %T') webkit10s $TAG start" >> ../logs/s10-q.log
bash s10/law10s.sh "$TAG" webkit scenarios-m10/p10-edge-fine.json scenarios-m10/p10-edge-390.json scenarios-m9/p9-persist-fine.json \
  scenarios-m3/p3-fold-wide-coarse.json scenarios-m3/p3-fold-wide-dark.json scenarios-m10/p10-kfedge-fine.json \
  scenarios-m10/p3-seatset-fine.json scenarios-m3/p3-region-fine.json
bash s10/cells10s.sh "$TAG" webkit cells:conc,glyph,o427,rail,xfout,hc1 face mark cause:seg || exit $?
R=../rows/s10-$TAG
{ for f in $(ls $R/p3-region-fine.wi8.webkit.*.json* 2>/dev/null | grep -v '\.strip'); do
    echo "== read6 $f"; node m6/read6.mjs "$f"; echo "== judge8"; node m8/judge8.mjs "$f"; done
  for f in $(ls $R/p10-edge-*.wi8.webkit.*.json* 2>/dev/null | grep -v '\.strip'); do echo "== edge10 $f"; node m10/edge10.mjs "$f"; done
} > "../logs/s10-$TAG-region-edge.webkit.txt" 2>&1
echo "$(date '+%F %T') webkit10s $TAG end" >> ../logs/s10-q.log
