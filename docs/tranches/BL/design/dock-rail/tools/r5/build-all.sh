#!/usr/bin/env bash
# build-all.sh: this round's pages. rc.3 (r4-base) gets round 5's page; the cure (b5-cure)
# gets round 5's and round 4's two. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../../trees" && pwd)"
bash "$HERE/build.sh" "$T/r4-base" slim-r5
for k in slim-r5 slim slim-c; do bash "$HERE/build.sh" "$T/b5-cure" "$k"; done
