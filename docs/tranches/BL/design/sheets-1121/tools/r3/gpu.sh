#!/usr/bin/env bash
# gpu.sh: the GPU lane, one browser: round 2's probe (tools/r2/probe.mjs, group gpu) on round 3's
# pages in trees/k2-dist. Chrome for Testing (channel "chromium") with ANGLE on Metal, the need
# cited in tools/r2/probe.mjs's header: rows 169 (the Slider) and 180 (the side sheet's open),
# O-405 (a scroll inside an open phone sheet at its top rung) and the halo's cost are frame-time
# claims, and the default headless shell renders frames in software (SwiftShader). Rel and cure3.
#   guarded --cpu-cores 0 --timeout 20 -- bash tools/r3/gpu.sh
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
node "$REC/tools/serve.mjs" "$DIST" 5335 > "$RD/serve-g-gpu.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) gpu lane on rel,cure3"
node "$REC/tools/r2/probe.mjs" chromium 5335 "$RD/g-gpu.json" gpu rel,cure3 gpu
echo "== $(date +%T) done"
