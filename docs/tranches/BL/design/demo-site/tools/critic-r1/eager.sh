#!/bin/bash
# eager.sh: the demo's eager graph (modulepreloads + entry, bytes) at each commit of the critic's
# stack tree, built through the guard with a private cache; the tree is returned to its head.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
T=$LANE/trees/critic-r1/stack
test -d "$T"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
HEAD=$(git -C "$T" rev-parse HEAD)
trap 'git -C "$T" checkout -q "$HEAD"' EXIT
for c in $(git -C "$T" rev-list --reverse HEAD); do
  git -C "$T" checkout -q "$c"
  "$LANE/tools/critic-r1/build.sh" stack >/dev/null
  (cd "$T" && node -e '
const fs=require("fs");const h=fs.readFileSync("dist-demo/index.html","utf8");
const pre=[...h.matchAll(/rel="modulepreload"[^>]*href="([^"]+)"/g)].map(m=>m[1]);
const ent=[...h.matchAll(/<script type="module"[^>]*src="([^"]+)"/g)].map(m=>m[1]);
let b=0;for(const f of [...pre,...ent]) b+=fs.statSync("dist-demo"+f).size;
console.log(process.argv[1].padEnd(14), String(pre.length).padStart(3), "+", ent.length, String(b).padStart(8), "B", b>492*1024?"over 503808":"");' "$(git -C "$T" log -1 --format=%s)")
done
