#!/usr/bin/env bash
# land-check.sh <tree tag>: run INSIDE one guarded run, after the WebKit leg (it switches the
# tree). The landing LANDING.md gives, read on an import of release/11.3.0's head as it then
# stands (tools/tree.sh release/11.3.0=<tree tag>):
#   1. `git am --3way` of the row on a branch am1130 (logs/am.<tree tag>.txt);
#   2. the CHANGELOG entry (tools/changelog-line.md) placed first under 11.3.0's Documentation
#      heading as a `docs(changelog)` commit, and the release's prose test,
#      tests/docs/consumer-prose.test.ts (logs/prose.<tree tag>.txt);
#   3. the edge page built over that tree, and the restated edge test on it, Chromium
#      (chromium-headless-new), light and dark (logs/land.chromium-headless-new.row.<tree tag>.*).
set -uo pipefail
source "$(dirname "$0")/lib.sh"
P="$D/rows/01-test-dock-static-edge-witness.patch"
H="$1"
trap '[ -n "${SERVE_PID:-}" ] && kill "$SERVE_PID" 2>/dev/null' EXIT
git -C "$T" checkout -q -f -B am1130 "$H"
git -C "$T" clean -fdq
{ git -C "$T" am --3way "$P"; echo "am rc=$?"; git -C "$T" log --format='%h %an %s' -3; } > "$L/am.$H.txt" 2>&1
cat "$L/am.$H.txt"
python3 -I "$D/tools/changelog.py" "$T/CHANGELOG.md" "$D/tools/changelog-line.md"
git -C "$T" commit -qam "docs(changelog): a static dock's edge takes --glass-border-dock (since 11.2.0)"
git -C "$T" diff HEAD~1 --stat | tail -1
(cd "$T" && node node_modules/vitest/vitest.mjs run --config vitest.edge.config.ts --maxWorkers=2 tests/docs/consumer-prose.test.ts) \
  > "$L/prose.$H.txt" 2>&1
echo "-- prose.$H rc=$?: $(sed 's/\x1b\[[0-9;]*m//g' "$L/prose.$H.txt" | grep -E '^ +Tests ' | tr -s ' ')"
build am1130 "$H" || exit 1
serve "$H" 5743 || exit 1
spec chromium-headless-new 5743 "glass-border-floating colours the folded edge" "$L/land.chromium-headless-new.row.$H"
