#!/usr/bin/env bash
# laid15.sh <clean-tree> <parked-dir>: the fifteenth pass, H.3 (RU-428's plant of the tree's layout, layable since RU-447). Inside a
# guarded run holding the seat's lock: puts the harness's pages into the clean tree's demo/ as the thirteenth's tree had
# them, runs the layout canon's unit file and G-14's Chromium set once under the label `laid`, and moves the pages out again
# to <parked-dir>. Both must fail with the pages in and pass (or fail as the clean tree does) with them out.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; P="$2"; L="$H/../logs/m15"
[ -e "$T/demo/__anim" ] || [ -e "$P" ] && { echo "pages already there"; exit 2; }
trap 'mv "$T/demo/__anim" "$P"' EXIT
cp -R "$H/pages/__anim" "$T/demo/__anim"
(cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/styles/layout-canon.test.ts 2>&1 | grep -E "Tests|FAIL|✗|×" | head -8)
python3 -I "$H/m15/g14_15.py" run "$T" laid chromium 1
