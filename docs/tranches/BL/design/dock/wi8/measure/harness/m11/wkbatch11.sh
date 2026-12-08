#!/usr/bin/env bash
# wkbatch11.sh: MEASURE-11 part H, every WebKit leg of parts H2 to H5 in ONE `guarded --exclusive webkit` run (WebKit 2287;
# one lock for the batch, since the machine's WebKit lock queue held the first batch 20 min and more). In order:
#   1. each eleventh plant's kept build (.m10-tip/dist-plant-<plant>, m11/plantrun11.sh) served on 5592 and its cells read
#      (m11/onbuild11.sh), rows to rows/m11-plant-<plant>/, side cells to their own logs;
#   2. the tip's build (dist-m10 on 5591, m10/serve10.sh prev, started before the run) for the eleventh's new readers;
#   3. the invitation-form cells (m11/inv11.mjs) on the tip's and v11.2.2's witness builds.
# Then each plant build is deleted (logs/m11-disk.log). Log: logs/m11-wkbatch.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; log="$L/m11-wkbatch.txt"
cat > "$L/.m11-wkbatch.sh" <<INNER
set -u
cd "$H"
ob() { P="\$1"; shift; rm -f "$R/m11-plant-\$P"/*.webkit.*; echo "== plant \$P \$(date '+%T')"; "$H/m11/onbuild11.sh" "dist-plant-\$P" webkit "../rows/m11-plant-\$P" "\$@"; }
ob ru208-nofresh p3-region-fine p3-fold-outlet-fine
ob ru209-nohold p3-swap-color-fine p3-swap-return-15 p3-seatset-fine p3-region-fine "node m11/cells11.mjs 5592 m11-plant-ru209-nohold --engine webkit --only vpane"
ob ru190-ends12 "node m10/cells10.mjs 5592 m11-plant-ru190-ends12 --engine webkit --only conc"
ob ru190-o427 "node m10/cells10.mjs 5592 m11-plant-ru190-o427 --engine webkit --only o427"
ob ru190-snap p3-fold-wide-coarse p10-edge-fine
ob ru190-segpress "node m9/ink9.mjs 5592 m11-plant-ru190-segpress --engine webkit --pages nav,dials --grounds field --base ../logs/m8-ink-base.webkit.json"
ob ru190-platedock "node m10/cause10.mjs 5592 m11-plant-ru190-platedock --engine webkit --only atlas"
ob dwell-half "node m9/h1.mjs 5592 m11-plant-dwell-half --engine webkit --only k"
ob ind-flush "node m11/cells11.mjs 5592 m11-plant-ind-flush --engine webkit --only indic"
ob ha3pitch "node m11/cells11.mjs 5592 m11-plant-ha3pitch --engine webkit --only hasym"
ob hc3-font p10-edge-fine p10-edge-390 "node m11/cells11.mjs 5592 m11-plant-hc3-font --engine webkit --only toolbar"
ob facerule "node m11/face11.mjs 5592 m11-plant-facerule --engine webkit"
echo "== the tip's build \$(date '+%T')"
node m11/cells11.mjs 5591 h-tip --engine webkit --only hasym,indic,ringd,gregg,toolbar,vpane 2>&1 | cut -c1-400
node m11/face11.mjs 5591 h-tip --engine webkit 2>&1 | grep -E 'w-vert|w-pill|^pill' | cut -c1-300
echo "== the invitation form \$(date '+%T')"
node m11/inv11.mjs webkit tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122 ../logs/m11-h-inv.webkit.json 2>&1 | cut -c1-400
echo "== done \$(date '+%T')"
INNER
echo "== wkbatch11 $(date '+%F %T') (load $(sysctl -n vm.loadavg))" >> "$log"
"$H/m10/serve10.sh" prev start >> "$log" 2>&1
(cd "$H" && $G --exclusive webkit --timeout 90 -- bash "$L/.m11-wkbatch.sh") >> "$log" 2>&1
echo "webkit rc=$? $(date '+%F %T')" >> "$log"
for P in ru208-nofresh ru209-nohold ru190-ends12 ru190-o427 ru190-snap ru190-segpress ru190-platedock dwell-half ind-flush ha3pitch hc3-font facerule; do
  gzip -f "$R/m11-plant-$P"/*.rows.json 2>/dev/null; rm -rf "$T/dist-plant-$P"; echo "$(date '+%F %T') dist-plant-$P deleted after its WebKit leg" >> "$L/m11-disk.log"
done
rm -f "$L/.m11-wkbatch.sh"
