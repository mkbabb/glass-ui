#!/bin/bash
# serve.sh: three demo servers for the owner's audit: 12.0.0 so far (5611), the redesigned dock (5612), the released 11.4.1 (5613). Ctrl-C or a TERM stops all three.
set -euo pipefail
P=/Users/mkbabb/Programming; G=$P/glass-ui; A=$G/docs/tranches/BL/driver/audit-server
trap 'kill $(jobs -p) 2>/dev/null; wait' EXIT INT TERM
one() { # name root port vite
  cat > "$A/$1.config.ts" <<C
import base from "$2/vite.config";
export default { ...(base as object), root: "$2", cacheDir: "$A/cache/$1", optimizeDeps: { entries: ["index.html"], exclude: ["@mkbabb/glass-ui"] } };
C
  (cd "$2" && exec node "$4/vite/bin/vite.js" --config "$A/$1.config.ts" --host localhost --port "$3" --strictPort > "$A/logs/$1.log" 2>&1) &
}
one v12 "$P/.glass-release-1200" 5611 "$P/.glass-release-1140/node_modules"
one dock "$A/trees/dock" 5612 "$G/node_modules"
one today "$P/.glass-release-1141" 5613 "$P/.glass-release-1140/node_modules"
wait
