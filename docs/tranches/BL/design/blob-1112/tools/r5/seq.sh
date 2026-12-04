#!/usr/bin/env bash
# seq.sh: round 5's browser cells, one run at a time, each through the guard. WebKit is
# queued first (the lock is contended) and kept to the K1 cells; then Chromium's default
# headless shell (SwiftShader, color's software tier); then Chromium on the GPU lane
# (Chrome for Testing with ANGLE on Metal, cited for the WebGPU path's held frames). A
# refusal or stop is logged and that run is not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/r5/probe-r5.mjs
R=$D/readings/r5

echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 20 -- "$D/tools/run.sh" "$P" webkit "$R/webkit.json" r5base,r5r4,r5land \
    "pairColor@light,pairColor@dark,slowPauseMid@light,hiddenPauseMid@light" > "$R/webkit.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"

echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 20 -- "$D/tools/run.sh" "$P" chromium "$R/chromium.json" r5base,r5r4,r5land \
    "pairColor@light,pairColor@dark,pairColor@light+slow,slowPauseMid@light,hiddenPauseMid@light,hiddenPauseMid@dark,heldColor@light,heldColor@light+slow,pauseColor@light" > "$R/chromium.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"

echo "chromium-gpu queued $(date '+%H:%M:%S')"
"$G" --cpu-cores 0 --timeout 20 -- "$D/tools/run.sh" "$P" chromium-gpu "$R/chromium-gpu.json" r5r4,r5land \
    "heldColor@light,pairColor@light" > "$R/chromium-gpu.log" 2>&1
echo "chromium-gpu exit $? at $(date '+%H:%M:%S')"
