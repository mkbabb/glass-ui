#!/usr/bin/env bash
# rows.sh: writes cure.patch and the five row patches from branch lane, and proves both ways give one tree.
set -euo pipefail
L="$(cd "$(dirname "$0")/.." && pwd)"; T="$L/trees/t"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
[ -z "$(git -C "$T" status --porcelain)" ] || { echo dirty; exit 1; }
g() { git -C "$T" "$@"; }
g diff v0 lane > "$L/cure.patch"
g checkout -q -B rows v0
g apply --index "$L/rows/1-focus-ring-reach.patch"; g commit -qm 1
g apply --index "$L/rows/2-keys.patch"; g checkout -q lane -- src/components/tabs tests/components/custom/tabs src/composables; g commit -qm 2
g checkout -q lane -- src tests; g checkout -q v0 -- tests/components/easing.contract.test.ts; g rm -q --cached src/components/toggle-group/README.md; rm "$T/src/components/toggle-group/README.md"; g commit -qm 3
g checkout -q lane -- DESIGN.md demo src/components/toggle-group/README.md; g commit -qm 4
g checkout -q lane -- tests; g commit -qm 5
i=4; for n in 1-focus-ring-reach 2-keys 3-the-tile-and-the-held-line 4-docs 5-easing-props; do g diff "rows~$((i+1))" "rows~$i" 2>/dev/null > "$L/rows/$n.patch" || true; i=$((i-1)); done
g diff --quiet rows lane && echo "rows = lane"
g checkout -q -B check v0; for p in "$L"/rows/*.patch; do g apply --index "$p"; done; g commit -qm check; g diff --quiet check lane && echo "patches = lane"
g checkout -q -B check2 v0; g apply --check "$L/cure.patch" && g apply --index "$L/cure.patch"; g commit -qm cure; g diff --quiet check2 lane && echo "cure = lane"
g checkout -q lane; g branch -qD rows check check2
