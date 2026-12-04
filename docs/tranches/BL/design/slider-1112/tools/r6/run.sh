#!/usr/bin/env bash
# run.sh <probe> <engine> <out.json> <labels> <cells>: serves trees/r6-dist on a free port,
# runs one critic probe once (unchanged), and stops the server on exit. <probe>: r3 (the
# round-3 critic's probe.mjs), r4 (the round-4 critic's probe.mjs), r4d (its probe4.mjs, the
# dock and grab cells, Chromium only), r5 (the round-5 critic's probe5.mjs: kf, wkf, dock2,
# dockswipe, errs, wtap). Labels in trees/r6-dist: round 6's builds, and links to the
# critics' builds of the 11.1.2 head and round 5's 11.1.x cure. Run under the guard; a WebKit
# run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
probe=$1 engine=$2 out=$3 labels=$4 cells=$5
case "$probe" in
  r3) P=$DIR/record/critic-r3/tools/probe.mjs ;;
  r4) P=$DIR/record/critic-r4/tools/probe.mjs ;;
  r4d) P=$DIR/record/critic-r4/tools/probe4.mjs ;;
  r5) P=$DIR/record/critic-r5/tools/probe5.mjs ;;
  *) echo "refused: $probe" >&2; exit 9 ;;
esac
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/r6-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $probe $engine start: $labels / $cells"
cd "$(dirname "$P")"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$P" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $probe $engine done"
