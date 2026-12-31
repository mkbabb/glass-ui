#!/usr/bin/env bash
# release.sh's three pixel-floor steps on the head's copy, with a private port and Vite cache. Run through guarded.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; T=$D/trees/h-d5a781554; O=$D/readings/floor; mkdir -p "$O"
cat > "$T/tests-visual/.rel-floor.config.ts" <<'C'
import cfg from "./playwright.config";
const ws = cfg.webServer as Record<string, unknown>;
export default { ...cfg, webServer: { ...ws, command: "npx vite --config .rel-vite.config.ts --host localhost --port " + process.env.GLASS_UI_DEMO_PORT } };
C
export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE=$D/trees/vite-cache-floor
export GLASS_UI_DEMO_PORT=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
export GLASS_UI_DEMO_URL=http://localhost:$GLASS_UI_DEMO_PORT
cd "$T/tests-visual"
arm() { local n=$1; shift; local v=$1; shift; echo "== $n load=$(sysctl -n vm.loadavg)"; PI_REPORT=$O/$n.json npx playwright test -c .rel-floor.config.ts substrate-paints-color.spec.ts --project=chromium-headless-new "$@" > "$O/$n.log" 2>&1; echo "playwright rc=$?"; node pi-gate-verify.mjs $v --report="$O/$n.json"; echo "$n verify rc=$?"; }
arm green "--expect=green"
PI_PLANT=all arm planted "--expect=planted-red --floors=aurora,blob --plant=all"
PI_PLANT=blob-flood arm flood "--expect=planted-red --floors=blob-ceiling --plant=blob-flood" -g 'blob keeps'
