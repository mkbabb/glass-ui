#!/usr/bin/env bash
# chain.sh: the browser runs in turn, so no Chromium run of this seat stands beside a WebKit
# one: the Chromium witness cells (r9/probes.sh chromium), then, once they end, the WebKit run
# (r9/wk.sh: the WebKit witness cells and the webkit-phone gate) queued for the lock. Each under
# its own guarded call.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
cd "$SR" || exit 9
echo "$(date +%T) chromium probes queued"
~/.claude/guard/guarded --timeout 30 -- bash r9/probes.sh chromium 7311 c; echo "$(date +%T) chromium probes exit $?"
echo "$(date +%T) webkit queued"
~/.claude/guard/guarded --exclusive webkit --timeout 45 -- bash r9/wk.sh; echo "$(date +%T) webkit exit $?"
