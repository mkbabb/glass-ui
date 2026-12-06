#!/usr/bin/env bash
# gpu.sh: the GPU lane, one browser: Chrome for Testing (channel "chromium") with ANGLE on Metal,
# cited in probe.mjs's header (frame times are the claim; the headless shell is SwiftShader).
# Rows 169 (the Slider) and 180 (the side sheet's open), O-405 (a scroll inside an open phone
# sheet) and the halo's cost, on rel and the cure.
#   guarded --cpu-cores 0 --timeout 20 -- bash tools/r2/gpu.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2
bash "$R/run.sh" chromium 5293 g-gpu gpu rel,cure gpu
