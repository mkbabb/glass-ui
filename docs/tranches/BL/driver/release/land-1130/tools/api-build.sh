#!/usr/bin/env bash
# api-build.sh: the API lane's witness page (design/m1-api/tools/w, with every round's mounts) built
# over trees/wk, a copy of the head, into trees/wk/w-head, for tools/api-probe.mjs. As the lane's
# tools/r4/build.sh does it, without a checkout. One guarded run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130/trees/wk
test -d "$T/.git"
mkdir -p "$T/w-src" && cp -R "$D/tools/w/." "$T/w-src/"
cp "$D/readings/critic-r2/mounts/"*.vue "$D/tools/r3/mounts/"*.vue "$D/readings/critic-r3/mounts/"*.vue "$D/tools/r4/mounts/"*.vue "$T/w-src/mounts/"
sed -i '' "s#outDir: resolve(tree, \"w-dist\")#outDir: resolve(tree, \"w-head\")#" "$T/w-src/vite.w.config.ts"
grep -q '"w-head"' "$T/w-src/vite.w.config.ts"
cd "$T"
~/.claude/guard/guarded --timeout 15 -- node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel error
echo "$(date +%T) built w-head over $(git -C "$T" log --format=%s -1)"
