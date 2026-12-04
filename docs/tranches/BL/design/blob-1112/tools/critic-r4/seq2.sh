#!/usr/bin/env bash
# seq2.sh: color's parked repaint (pairColor) on the head, round 3's rows and round 4's
# rows, one run at a time through the guard: Chromium's default headless shell
# (SwiftShader, color's software tier), then Playwright WebKit under its lock. A refusal
# or stop is logged and not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/critic-r4/probe-c4.mjs
R=$D/readings/critic-r4
LABELS=r4base,r4r3,r4land

echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 20 -- "$D/tools/run.sh" "$P" chromium "$R/chromium-pair.json" "$LABELS" \
    "pairColor@light,pairColor@dark,pairColor@light+slow" > "$R/chromium-pair.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"

echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 20 -- "$D/tools/run.sh" "$P" webkit "$R/webkit-pair.json" "$LABELS" \
    "pairColor@light,pairColor@dark" > "$R/webkit-pair.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"
