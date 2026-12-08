#!/usr/bin/env bash
# round2.sh <prep|chromium|webkit> <tree tag>: the build seat's round 2, each leg INSIDE its
# own guarded run (webkit: `guarded --exclusive webkit`). <tree tag> is an import of
# release/11.3.0's head as it stands (tools/tree.sh <commit>=<tree tag>).
#   prep      the landing LANDING.md gives, on a branch am1130b: `git am --3way` of the row
#             (logs/am.<tag>.txt), the CHANGELOG entry (tools/changelog-line.md) placed by
#             tools/changelog.py as a docs(changelog) commit, the release's id patterns over
#             the entry (tools/entry-ids.mjs, logs/entry-ids.<tag>.txt), row 53's unit test
#             (logs/unit53.<tag>.txt), and the edge page built over that tree (dist-edge-<tag>)
#   chromium  on that page (the tree stays on am1130b): the head's own 11.0.2 test (a copy in
#   webkit    tests-visual/orig/), the restated test (light and dark), row 53's cell
#             (tools/cell.mjs) and the critic's probe (tools/critic/probe.mjs), in
#             chromium-headless-new and coarse-touch, or webkit (2287) and webkit-2311
#   knobs     on that page, Chromium (chromium-headless-new): the spec's end-knob test ("edge ·
#             a host's --dock-plate-expanded-border and --dock-plate-collapsed-border still
#             colour the plate edge", a live dock), which reads the CHANGELOG line's "each knob
#             still colours its own end" on a live dock
set -uo pipefail
source "$(dirname "$0")/lib.sh"
LEG="$1"; H="$2"
P="$D/rows/01-test-dock-static-edge-witness.patch"
TITLE="glass-border-floating colours the folded edge"
if [ "$LEG" = prep ]; then
  git -C "$T" checkout -q -f -B am1130b "$H"
  git -C "$T" clean -fdq
  { git -C "$T" am --3way "$P"; echo "am rc=$?"; git -C "$T" log --format='%h %an %s' -3; } > "$L/am.$H.txt" 2>&1
  cat "$L/am.$H.txt"
  python3 -I "$D/tools/changelog.py" "$T/CHANGELOG.md" "$D/tools/changelog-line.md" || exit 1
  git -C "$T" commit -qam "docs(changelog): a static dock's edge takes --glass-border-dock (since 11.2.0)"
  git -C "$T" diff HEAD~1 --stat | tail -1
  node "$D/tools/entry-ids.mjs" "$T/tests/docs/consumer-prose.test.ts" "$D/tools/changelog-line.md" > "$L/entry-ids.$H.txt" 2>&1
  echo "-- entry-ids.$H rc=$?: $(head -1 "$L/entry-ids.$H.txt")"
  cp "$D/tools/vitest.edge.config.ts" "$T/vitest.edge.config.ts"
  (cd "$T" && node node_modules/vitest/vitest.mjs run --config vitest.edge.config.ts --maxWorkers=2 tests/styles/dock-static-edge.test.ts) \
    > "$L/unit53.$H.txt" 2>&1
  echo "-- unit53.$H rc=$?: $(sed 's/\x1b\[[0-9;]*m//g' "$L/unit53.$H.txt" | grep -E '^ +Tests ' | tr -s ' ')"
  # build() checks out its ref with -f and cleans; am1130b is the branch just made
  build am1130b "$H"
  exit $?
fi
[ "$(git -C "$T" rev-parse --abbrev-ref HEAD)" = am1130b ] || { echo "the tree is not on am1130b"; exit 1; }
[ -d "$T/dist-edge-$H" ] || { echo "no page dist-edge-$H"; exit 1; }
trap '[ -n "${SERVE_PID:-}" ] && kill "$SERVE_PID" 2>/dev/null; git -C "$T" clean -fdq -- tests-visual/orig' EXIT
serve "$H" 5741 || exit 1
mkdir -p "$T/tests-visual/orig"
git -C "$T" show "$H:tests-visual/release-11-0-2.spec.ts" > "$T/tests-visual/orig/release-11-0-2.spec.ts"
if [ "$LEG" = knobs ]; then
  spec chromium-headless-new 5741 "dock-plate-expanded-border and --dock-plate-collapsed-border still colour" "$L/r2.knobs.chromium-headless-new.$H"
  exit 0
fi
if [ "$LEG" = webkit ]; then ENGINES="webkit webkit-2311"; PROJECTS="webkit webkit-2311"
else ENGINES="chromium"; PROJECTS="chromium-headless-new coarse-touch"; fi
for Pj in $PROJECTS; do
  spec_file=tests-visual/orig/release-11-0-2.spec.ts spec "$Pj" 5741 "$TITLE" "$L/r2.orig.$Pj.$H"
  spec "$Pj" 5741 "$TITLE" "$L/r2.row.$Pj.$H"
done
for e in $ENGINES; do
  node "$D/tools/cell.mjs" "$e" "$H@http://127.0.0.1:5741" > "$L/r2.cell.$e.$H.jsonl" 2> "$L/r2.cell.$e.$H.err"
  echo "-- r2.cell.$e rc=$?: $(wc -l < "$L/r2.cell.$e.$H.jsonl") lines"
  node "$D/tools/critic/probe.mjs" "$e" "$H@http://127.0.0.1:5741" > "$L/r2.probe.$e.$H.jsonl" 2> "$L/r2.probe.$e.$H.err"
  echo "-- r2.probe.$e rc=$?: $(wc -l < "$L/r2.probe.$e.$H.jsonl") lines"
done
