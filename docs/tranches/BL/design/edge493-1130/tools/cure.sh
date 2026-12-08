#!/usr/bin/env bash
# cure.sh <chromium|webkit>: part 3. Run INSIDE one guarded run (WebKit: `guarded
# --exclusive webkit`). The tree stands on its `row` branch (v11.2.2 with the row) and is
# not switched. Serves the kept builds, v11.2.2's edge page on 5741 (the row changes no
# src, so it is the cure's page) and v11.1.4's on 5742 (the last tag before the change),
# and reads on each:
#   orig   the 11.0.2 test as v11.2.2 publishes it (tests-visual/orig/, a copy of the
#          tag's own spec), light: RED on v11.2.2, GREEN on v11.1.4
#   row    the restated test from the row, light and dark: GREEN on v11.2.2, RED on
#          v11.1.4 at the static clause
#   cell   row 53's own cell and the two host forms (tools/cell.mjs), light and dark
# Chromium reads chromium-headless-new and coarse-touch; WebKit the webkit project (2287).
set -uo pipefail
source "$(dirname "$0")/lib.sh"
E="$1"
[ "$(git -C "$T" rev-parse --abbrev-ref HEAD)" = row ] || { echo "the tree is not on row"; exit 1; }
PIDS=()
trap 'for p in "${PIDS[@]}"; do kill "$p" 2>/dev/null; done; git -C "$T" clean -fdq -- tests-visual/orig' EXIT
serve v11.2.2 5741 && PIDS+=("$SERVE_PID") || exit 1
serve v11.1.4 5742 && PIDS+=("$SERVE_PID") || exit 1
mkdir -p "$T/tests-visual/orig"
git -C "$T" show v11.2.2:tests-visual/release-11-0-2.spec.ts > "$T/tests-visual/orig/release-11-0-2.spec.ts"
G="glass-border-floating colours the folded edge"
if [ "$E" = webkit ]; then PROJECTS="webkit"; else PROJECTS="chromium-headless-new coarse-touch"; fi
for P in $PROJECTS; do
  for b in v11.2.2:5741 v11.1.4:5742; do
    build=${b%%:*}; port=${b##*:}
    spec_file=tests-visual/orig/release-11-0-2.spec.ts spec "$P" "$port" "$G" "$L/cure.$P.orig.$build"
    spec "$P" "$port" "$G" "$L/cure.$P.row.$build"
  done
done
node "$D/tools/cell.mjs" "$E" "v11.2.2@http://127.0.0.1:5741" "v11.1.4@http://127.0.0.1:5742" > "$L/cell.$E.jsonl" 2> "$L/cell.$E.err"
echo "-- cell.$E rc=$?: $(wc -l < "$L/cell.$E.jsonl") lines"
