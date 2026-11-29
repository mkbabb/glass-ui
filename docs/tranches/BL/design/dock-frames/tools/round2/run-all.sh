#!/usr/bin/env bash
# run-all.sh: round 2's browser runs after the cure probe, as two guarded batches (one
# browser at a time inside each): Chromium, then WebKit under --exclusive webkit. A step
# that fails is logged and the batch goes on; nothing is retried.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
G="$HOME/.claude/guard/guarded"
cd "$REC"
"$G" --timeout 75 -- bash tools/round2/batch.sh chromium
echo "chromium batch exit $?"
"$G" --exclusive webkit --timeout 85 -- bash tools/round2/batch.sh webkit
echo "webkit batch exit $?"
