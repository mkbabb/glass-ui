#!/usr/bin/env bash
# Critic round 3: reseed.browser.test.ts on the head (trees/critic-r3 at cure3). run-reseed.sh <engine>
# Run under guarded by the caller (WebKit under --exclusive webkit).
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r3"
O="$R/readings/critic-r3"
test -d "$T/.git"
git -C "$T" diff --quiet refs/tags/cure3 -- src
cd "$T"
echo "$(date +%H:%M:%S) $1 reseed"
GLASS_BROWSER="$1" npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose tests/critic3/reseed.browser.test.ts > "$O/$1-cure3-reseed.txt" 2>&1 || true
echo "$(date +%H:%M:%S) $1 done"
