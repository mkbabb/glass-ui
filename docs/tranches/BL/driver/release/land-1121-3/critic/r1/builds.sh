#!/bin/bash
# builds.sh: the critic's build reads in trees/c1. On the cure: library build, npm pack (the
# ratchet), typecheck, demo build, the boot-graph gate, the eager graph's count and bytes, and the
# three item-70 browser tests in Chromium. On the base: demo build and the eager graph. guarded.
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/trees/c1
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/critic/r1
G=/Users/mkbabb/.claude/guard/guarded
test -d "$T/.git" || exit 1
cd "$T" || exit 1
log() { echo "$(date '+%H:%M:%S') $*" >> "$R/builds.txt"; }
graph() { node -e '
const fs=require("fs"),p=require("path");const d=process.argv[1];const h=fs.readFileSync(p.join(d,"index.html"),"utf8");
const pre=[...h.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map(m=>m[1]);
const ent=[...h.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map(m=>m[1]);
let b=0;const files=[...pre,...ent];for(const f of files){b+=fs.statSync(p.join(d,f.replace(/^\//,""))).size}
console.log(JSON.stringify({modulepreloads:pre.length,entries:ent.length,bytes:b,files}));' "$T/dist-demo"; }
git -C "$T" checkout -q cure || exit 1
log "cure $(git -C "$T" rev-parse --short HEAD)"
$G --timeout 20 -- npm run build > "$R/cure-build.log" 2>&1; log "build rc $?"
$G --light --timeout 10 -- npm pack --dry-run --ignore-scripts --json > "$R/cure-pack.json" 2> "$R/cure-pack.err"; log "pack rc $?"
$G --light --timeout 20 -- npm run typecheck > "$R/cure-typecheck.log" 2>&1; log "typecheck rc $?"
$G --timeout 20 -- npm run demo:dist:build > "$R/cure-demo.log" 2>&1; log "demo rc $?"
graph > "$R/cure-graph.json"; log "graph rc $?"
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/boot-graph.test.ts > "$R/cure-bootgraph.log" 2>&1; log "bootgraph rc $?"
$G --timeout 15 -- node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/styles/dock-static-nested.browser.test.ts tests/components/slider.touch-target.browser.test.ts tests/components/segmented-tabs.caption-floor.browser.test.ts > "$R/cure-btests-chromium.log" 2>&1; log "btests chromium rc $?"
git -C "$T" checkout -q base || exit 1
log "base $(git -C "$T" rev-parse --short HEAD)"
$G --timeout 20 -- npm run demo:dist:build > "$R/base-demo.log" 2>&1; log "base demo rc $?"
graph > "$R/base-graph.json"; log "base graph rc $?"
git -C "$T" checkout -q cure
log "done"
