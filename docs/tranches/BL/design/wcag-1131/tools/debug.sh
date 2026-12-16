#!/usr/bin/env bash
# debug.sh <label> <port> <query> <js>: serve dist-<label>, run tools/debug.mjs, stop the server.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
serve "$1" "$2"
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
node "$D/tools/debug.mjs" "$2" "$3" "$4"
