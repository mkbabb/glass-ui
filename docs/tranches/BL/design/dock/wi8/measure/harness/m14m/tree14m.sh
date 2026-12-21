#!/usr/bin/env bash
# tree14m.sh <ref>: MEASURE-14 part M (m13m/tree13m.sh with its log in logs/m14m). tree.sh <ref>: MEASURE-13 part M (s13/tree.sh, its log in logs/m13m). Lays `git archive <ref>` (docs/ left out) over the one build tree of this seat,
# .s13-tree in the wi8 worktree, node_modules linked to the main checkout's. Files are written over; none is removed
# (the session refuses tree removals here), so the tree's src/ is then checked equal to <ref> by pm/clean.py, which
# names any file the ref no longer has. Log: logs/s13/tree.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.s13-tree"; L="$H/../logs/m14m"
REF="$1"; SHA=$(git -C "$W" rev-parse --short "$REF"); mkdir -p "$T" "$L"
git -C "$W" archive "$REF" -- . ':(exclude)docs' | tar -x -C "$T"
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
echo "$SHA" > "$T/.s13-ref"
# the measure's pages (m10/pages10.sh's layout, laid over with nothing removed): the banked harness app at eeda4cc64,
# the compositions m6 to m8 (later ones win), m8/dock-comp.vue, both registered, and the dist config's demo entry
git -C "$W" archive eeda4cc64 demo/__anim | tar -x -C "$T"
mkdir -p "$T/demo/__anim/mounts/comp"
cp "$H/m6/comp/"*.vue "$H/m7/comp/"*.vue "$H/m8/comp/"*.vue "$T/demo/__anim/mounts/comp/" 2>/dev/null; cp "$H/m8/comp/"*.vue "$T/demo/__anim/mounts/comp/"
cp "$H/m11/paper.stage.vue" "$T/demo/__anim/mounts/comp/paper.stage.vue"
# RU-414: the action row as the tip's demo story has it (Format passes `active` with `aria-pressed`)
cp "$H/m14m/comp/action-row.stage.vue" "$T/demo/__anim/mounts/comp/action-row.stage.vue"
cp "$H/m8/dock-comp.vue" "$T/demo/__anim/mounts/dock-comp.vue"
grep -q '"dock-comp"' "$T/demo/__anim/registry.ts" || sed -i '' 's|    dock: { mount: "hand" },|    dock: { mount: "hand" },\n    "dock-comp": { mount: "hand" },|' "$T/demo/__anim/registry.ts"
grep -q '"dock-wi8"' "$T/demo/__anim/registry.ts" || sed -i '' 's|    dock: { mount: "hand" },|    dock: { mount: "hand" },\n    "dock-wi8": { mount: "hand" },|' "$T/demo/__anim/registry.ts"
grep -q '__anim/entry' "$T/demo/main.ts" || { echo "the tree's demo/main.ts does not boot the harness" >&2; exit 3; }
grep -q 'm10-demo-entry' "$T/demo/vite.demo-dist.config.ts" || python3 -I - "$T/demo/vite.demo-dist.config.ts" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "        pagesAssetMiss(),\n    ],"
assert s.count(old) == 1, "dist config plugins anchor"
s = s.replace(old, "        pagesAssetMiss(),\n        { name: \"m10-demo-entry\", transform: (code: string, id: string) => (id.endsWith(\"/demo/main.demo.ts\") ? { code, map: null, moduleSideEffects: true } : null) },\n    ],")
open(p, "w").write(s)
PY
echo "$(date '+%F %T') tree: $REF ($SHA) laid over $T, $(du -sh "$T" | cut -f1)" >> "$L/tree.log"
CLEAN_REF="$SHA" python3 -I "$H/pm/clean.py" "$T" | tee -a "$L/tree.log"
