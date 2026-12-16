#!/usr/bin/env bash
# pack.sh: on tree c1 at v11.3.0 + the mix-crash row + cure.patch, build the library as the
# package ships it (vite.config.ts) and run glass's own `verify:package`, which packs with
# npm into a temporary directory outside the tree and holds the bundle ratchet and the
# published-name roster. Run INSIDE a guarded run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r2; L=$C/logs
[ -d "$T/.git" ] || exit 1
git -C "$T" apply --check -R "$D/cure.patch"   # the tree stands at the cure
cat "$T/.bundle-ratchet" > "$L/pack.ratchet.txt"
echo "$(date '+%F %T') library build (cure)" >> "$L/runs.log"
(cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn) > "$L/lib.cure.build.log" 2>&1
echo "$(date '+%F %T') verify:package (cure)" >> "$L/runs.log"
(cd "$T" && node scripts/verify-export-types.mjs) > "$L/verify-package.cure.txt" 2>&1 && echo "verify rc=0" >> "$L/verify-package.cure.txt" || echo "verify rc=$?" >> "$L/verify-package.cure.txt"
(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null) > "$L/pack.cure.json" || true
echo "$(date '+%F %T') pack read: $(tail -1 "$L/verify-package.cure.txt")" >> "$L/runs.log"
