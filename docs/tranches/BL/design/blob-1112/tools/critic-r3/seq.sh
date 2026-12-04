#!/usr/bin/env bash
# seq.sh: the round 3 critic's browser cells, one run at a time. Chromium headless first
# (no exclusive lock), then Playwright WebKit under the machine-wide WebKit lock. Each run
# goes through the guard; a refusal or stop is logged and the next run is not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/critic-r3/probe-c3.mjs
R=$D/readings/critic-r3
LABELS=r3base,r3land2

echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 15 -- "$D/tools/run.sh" "$P" chromium "$R/chromium.json" "$LABELS" \
    "mountPaused@light+fall,mountPaused@light+gl,mountPaused@light,pause@light+reduce,pause@dark+reduce,palette@light+reduce,reveal@light+reduce,schemeFlip@light+back" \
    > "$R/chromium.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"

echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 25 -- "$D/tools/run.sh" "$P" webkit "$R/webkit.json" "$LABELS" \
    "pause@light+reduce,pause@dark+reduce,palette@light+reduce,reveal@light+reduce,mountPaused@light+fall,palette@dark,pauseColor@dark,schemeFlip@light,schemeFlip@light+back" \
    > "$R/webkit.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"
