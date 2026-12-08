#!/usr/bin/env bash
# dev.sh: critic round 2, INSIDE a guarded run. LANDING step 5's own way: the restated test on
# the dev server (vite, the tree's vite.config.ts) over release/11.3.0's head with the row and
# the entry (am1130c), and the head's own 11.0.2 test beside it, chromium-headless-new and
# coarse-touch (or PROJECTS, e.g. "webkit webkit-2311" under guarded --exclusive webkit). Vite's cache goes to the tree (.cache/vite-dev) through dev.config.ts, never to
# the shared node_modules/.vite. The server runs on localhost:5765 and is stopped on exit.
set -uo pipefail
source "$(dirname "$0")/lib.sh"
git -C "$T" checkout -q -f am1130c
grep -qx '/dev.config.ts' "$T/.git/info/exclude" || echo '/dev.config.ts' >> "$T/.git/info/exclude"
cat > "$T/dev.config.ts" <<'TS'
import { resolve } from "node:path";
import base from "./vite.config";
export default { ...base, cacheDir: resolve(__dirname, ".cache/vite-dev") };
TS
PID=""
trap '[ -n "$PID" ] && kill "$PID" 2>/dev/null; rm -rf "$T/tests-visual/orig"' EXIT
(cd "$T" && BROWSER=none exec node node_modules/vite/bin/vite.js --config dev.config.ts --host localhost --port 5765 --strictPort) > "$L/dev.serve.log" 2>&1 &
PID=$!
up=0
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 5 "http://localhost:5765/tests-visual/release-11-0-2/press-harness.html" && { up=1; break; }; sleep 0.5; done
[ "$up" = 1 ] || { echo "dev server did not come up"; tail -20 "$L/dev.serve.log"; exit 1; }
echo "dev server up $(date '+%T')"
mkdir -p "$T/tests-visual/orig"
git -C "$T" show "h1130b:tests-visual/release-11-0-2.spec.ts" > "$T/tests-visual/orig/release-11-0-2.spec.ts"
for P in ${PROJECTS:-chromium-headless-new coarse-touch}; do
  spec "$P" http://localhost:5765 "$EDGE" "$L/dev.row.$P.h1130"
  (cd "$T" && GLASS_UI_DEMO_URL=http://localhost:5765 PI_REPORT="$L/dev.orig.$P.h1130.json" node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts tests-visual/orig/release-11-0-2.spec.ts -g "$EDGE" --project="$P" --workers=1 --retries=0) > "$L/dev.orig.$P.h1130.txt" 2>&1
  echo "-- dev.orig.$P.h1130 rc=$?: $(grep -E '[0-9]+ (passed|failed)' "$L/dev.orig.$P.h1130.txt" | tr -s ' ' | tr '\n' ' ') $(grep -m1 -oE '(literal|mix)[^:]*, (live|held|static) dock[^:]*: [0-9.,e-]+ against [0-9.,e-]+' "$L/dev.orig.$P.h1130.txt")"
done
