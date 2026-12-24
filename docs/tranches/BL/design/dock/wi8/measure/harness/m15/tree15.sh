#!/usr/bin/env bash
# tree15.sh <ref>: m14m/tree14m.sh for the fifteenth pass (RU-447). Lays `git archive <ref>` (docs/ left out) over the one
# build tree .s13-tree and the measure's pages over that, from harness/pages/ (they left demo/ in this pass's first commit):
# harness/pages/__anim to demo/__anim, the ref's own demo/main.ts to demo/main.demo.ts, and harness/pages/main.ts, the page
# switch, to demo/main.ts. The later compositions (m6 to m8, m11, m14m) go over them as before. Files are written over and
# none is removed; src/ is then checked equal to <ref> by pm/clean.py, which names any file the ref no longer has.
# T15 names another tree. Log: logs/m15/tree.log.
set -euo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="${T15:-$W/.s13-tree}"; L="$H/../logs/m15"
REF="$1"; SHA=$(git -C "$W" rev-parse --short "$REF^{commit}"); mkdir -p "$T" "$L"
git -C "$W" archive "$SHA" -- . ':(exclude)docs' | tar -x -C "$T"
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
echo "$SHA" > "$T/.s13-ref"
if ! grep -q '__anim/entry' "$T/demo/main.ts"; then cp "$T/demo/main.ts" "$T/demo/main.demo.ts"; cp "$H/pages/main.ts" "$T/demo/main.ts"; fi
mkdir -p "$T/demo/__anim/mounts/comp"; cp -R "$H/pages/__anim/." "$T/demo/__anim/"
cp "$H/m6/comp/"*.vue "$H/m7/comp/"*.vue "$H/m8/comp/"*.vue "$T/demo/__anim/mounts/comp/" 2>/dev/null || true; cp "$H/m8/comp/"*.vue "$T/demo/__anim/mounts/comp/"
cp "$H/m11/paper.stage.vue" "$H/m14m/comp/action-row.stage.vue" "$T/demo/__anim/mounts/comp/"
cp "$H/m8/dock-comp.vue" "$T/demo/__anim/mounts/dock-comp.vue"
for k in dock-comp dock-wi8; do grep -q "\"$k\"" "$T/demo/__anim/registry.ts" || { echo "$k is not in the page registry" >&2; exit 3; }; done
grep -q 'm10-demo-entry' "$T/demo/vite.demo-dist.config.ts" || python3 -I - "$T/demo/vite.demo-dist.config.ts" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "        pagesAssetMiss(),\n    ],"
assert s.count(old) == 1, "dist config plugins anchor"
s = s.replace(old, "        pagesAssetMiss(),\n        { name: \"m10-demo-entry\", transform: (code: string, id: string) => (id.endsWith(\"/demo/main.demo.ts\") ? { code, map: null, moduleSideEffects: true } : null) },\n    ],")
open(p, "w").write(s)
PY
echo "$(date '+%F %T') tree: $REF ($SHA) laid over $T with harness/pages" >> "$L/tree.log"
CLEAN_REF="$SHA" python3 -I "$H/pm/clean.py" "$T" | tee -a "$L/tree.log"
