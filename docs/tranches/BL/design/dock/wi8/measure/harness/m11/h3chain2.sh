#!/usr/bin/env bash
# h3chain2.sh (h3chain.sh resumed after ru190-ends12, builds now --light): MEASURE-11 part H3, the Chromium legs of the eleventh's plants on builds, one at a time, each waiting while
# this seat's WebKit batch (m11/plantwk11.sh) runs, so the seat has one heavy run at a time. Each plant's build is kept for
# the WebKit batch. Logs: logs/m11-plant-<plant>.txt; side cells write their own logs.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"
waitwk() { while pgrep -f "onbuild11.sh dist-plant-[^ ]* webkit" >/dev/null; do sleep 20; done; }
run() { waitwk; echo "$(date '+%T') $1"; bash "$H/m11/plantrun11.sh" "$@"; }

run ru190-o427 "node m10/cells10.mjs 5592 m11-plant-ru190-o427 --engine chromium --only o427"
run ru190-snap p3-fold-wide-coarse p10-edge-fine
run ru190-segpress "node s9/seg9.mjs 5592 m11-plant-ru190-segpress --engine chromium"
run ru190-platedock "node m9m/atlashead.mjs 5592 m11-plant-ru190-platedock --engine chromium"
run dwell-half "node m9/h1.mjs 5592 m11-plant-dwell-half --engine chromium --only k"
run ind-flush "node m11/cells11.mjs 5592 m11-plant-ind-flush --engine chromium --only indic"
run ha3pitch "node m11/cells11.mjs 5592 m11-plant-ha3pitch --engine chromium --only hasym"
run hc3-font p10-edge-fine p10-edge-390 "node m11/cells11.mjs 5592 m11-plant-hc3-font --engine chromium --only toolbar"
run facerule "node m11/face11.mjs 5592 m11-plant-facerule --engine chromium"
echo "$(date '+%T') chain done"
