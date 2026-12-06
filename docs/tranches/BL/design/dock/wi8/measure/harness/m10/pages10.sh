#!/usr/bin/env bash
# pages10.sh <tree-dir> [base]: MEASURE-10 part H. m9/pages9.sh's layout with two changes: the audit harness app comes
# from the branch's own banked copy (`demo/__anim` at eeda4cc64, which already registers dock-wi8 and dock-comp; the main
# checkout's docs/tranches/BL/audit/animation/harness/app is gone), and the measure page is m10/dock-wi8.vue
# (m10/mkpage10.py's). The compositions (m6/comp, m7/comp, m8/comp; later ones win) and m8/dock-comp.vue are laid over it
# as before, and demo/main.ts boots the harness on ?c= (the banked main.ts already does).
# The tenth's fix (H1): the package's `sideEffects: ["*.css"]` makes the dynamically imported demo app (main.demo.ts)
# side-effect free, so the build dropped its body and the landing never mounted on any harness build (the ?c= pages call
# an export, so they did). The dist config gets one plugin that marks main.demo.ts alone as having side effects.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
TREE="$(cd "$1" && pwd)"
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
rm -rf "$TREE/demo/__anim"
git -C "$W" archive eeda4cc64 demo/__anim | tar -x -C "$TREE"
mkdir -p "$TREE/demo/__anim/mounts/comp"
cp "$HERE/m6/comp/"*.vue "$TREE/demo/__anim/mounts/comp/"
cp "$HERE/m7/comp/"*.vue "$TREE/demo/__anim/mounts/comp/"
cp "$HERE/m8/comp/"*.vue "$TREE/demo/__anim/mounts/comp/"
cp "$HERE/m8/dock-comp.vue" "$TREE/demo/__anim/mounts/dock-comp.vue"
grep -q '"dock-comp"' "$TREE/demo/__anim/registry.ts" || sed -i '' 's|    dock: { mount: "hand" },|    dock: { mount: "hand" },\n    "dock-comp": { mount: "hand" },|' "$TREE/demo/__anim/registry.ts"
if [ "${2:-}" != base ]; then
  cp "$HERE/m10/dock-wi8.vue" "$TREE/demo/__anim/mounts/dock-wi8.vue"
  grep -q '"dock-wi8"' "$TREE/demo/__anim/registry.ts" || sed -i '' 's|    dock: { mount: "hand" },|    dock: { mount: "hand" },\n    "dock-wi8": { mount: "hand" },|' "$TREE/demo/__anim/registry.ts"
fi
grep -q '"dock-comp"' "$TREE/demo/__anim/registry.ts" || { echo "registry patch failed" >&2; exit 3; }
if [ ! -f "$TREE/demo/main.demo.ts" ]; then mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"; fi
grep -q '__anim/entry' "$TREE/demo/main.ts" || cat > "$TREE/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__anim/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
EOT
grep -q 'm10-demo-entry' "$TREE/demo/vite.demo-dist.config.ts" || python3 - "$TREE/demo/vite.demo-dist.config.ts" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "        pagesAssetMiss(),\n    ],"
assert s.count(old) == 1, "dist config plugins anchor"
s = s.replace(old, "        pagesAssetMiss(),\n        { name: \"m10-demo-entry\", transform: (code: string, id: string) => (id.endsWith(\"/demo/main.demo.ts\") ? { code, map: null, moduleSideEffects: true } : null) },\n    ],")
open(p, "w").write(s)
PY
