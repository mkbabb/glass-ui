#!/usr/bin/env bash
# seq2.sh: round 4's browser cells, one run at a time, each through the guard. The
# first sequence (seq.sh) queued WebKit first at 06:04; another repo's WebKit run held
# the lock to about 06:39, so that queued run was taken down at 06:10 before it began,
# and this sequence reads the Chromium cells first: the default headless shell (the
# fall's own witness: its WebGPU entry point has no adapter), then Chromium on the GPU
# lane (Chrome for Testing, for the held frames' timings and the WebGPU path), then
# Playwright WebKit under the machine-wide WebKit lock. A refusal or stop is logged and
# that run is not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/r4/probe-r4.mjs
R=$D/readings/r4
LABELS=r4base,r4r3,r4land

echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 20 -- "$D/tools/run.sh" "$P" chromium "$R/chromium.json" "$LABELS" \
    "mountPaused@light,mountPaused@light+gl,heldColor@light,heldColor@dark,pauseColor@light,heldColor@light+slow" > "$R/chromium.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"

echo "chromium-gpu queued $(date '+%H:%M:%S')"
"$G" --cpu-cores 0 --timeout 20 -- "$D/tools/run.sh" "$P" chromium-gpu "$R/chromium-gpu.json" "$LABELS" \
    "mountPaused@light,heldColor@light,pauseColor@light" > "$R/chromium-gpu.log" 2>&1
echo "chromium-gpu exit $? at $(date '+%H:%M:%S')"

echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 20 -- "$D/tools/run.sh" "$P" webkit "$R/webkit.json" "$LABELS" \
    "mountPaused@light+fall,heldColor@light,pauseColor@dark" > "$R/webkit.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"
