#!/usr/bin/env bash
# r2-rest.sh: round 2's readings left after the WebKit batch, one after the other. First the
# Chromium batch on the scratch tree (tools/batch-r2.sh chromium, every step, one guarded
# browser run under this seat's lock); then the worktree's readings at the head
# (tools/head.sh into readings/r2/head); then the manifests of the worktree's dist/ and
# dist-demo/ beside round 1's (readings/r2/*.r1.sha256).
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
W=/Users/mkbabb/Programming/.glass-release-1131
L=$R/logs; O=$R/readings/r2
test -d "$W" && test "$(git -C "$W" rev-parse --show-toplevel)" = "$W" || exit 2
echo "$(date '+%F %T') r2-rest: start; release/11.3.1 at $(git -C "$W" rev-parse --short HEAD)" >> "$L/runs.log"
"$HOME/.claude/guard/guarded" --timeout 60 -- bash "$R/tools/seat.sh" r2-batch-chromium -- \
    bash "$R/tools/batch-r2.sh" chromium > "$L/guard.r2.chromium.txt" 2>&1
echo "$(date '+%F %T') r2 chromium batch: guarded exit $?" >> "$L/runs.log"
HEAD_OUT=$O/head bash "$R/tools/head.sh"
(cd "$W" && find dist -type f -print0 | sort -z | xargs -0 shasum -a 256) > "$O/dist.r2.sha256"
(cd "$W" && find dist-demo -type f -print0 | sort -z | xargs -0 shasum -a 256) > "$O/dist-demo.r2.sha256"
echo "$(date '+%F %T') r2-rest: done; manifests taken" >> "$L/runs.log"
