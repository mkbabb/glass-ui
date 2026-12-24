#!/bin/bash
# chain.sh: branch `chain` = v11.4.0 without docs/, then every lane's rows, one commit each, ending on the trees the lanes' own patches give.
set -euo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; T=$L/trees/t; test -d "$T/.git"
g() { git -C "$T" "$@"; }
same() { [ -z "$(g diff --stat "$1" "$2" | tail -1)" ] && echo "$1 = $2" || { echo "$1 and $2 differ:"; g diff --stat "$1" "$2"; }; }
row() { local l=$1 p=$2; g apply --index --3way --exclude='docs/*' "$p" 2>&1 | grep -iE 'conflict|error' || true
  U=$(g diff --name-only --diff-filter=U | tr '\n' ' '); [ -z "$U" ] || { echo "$l $(basename "$p"): both sides in $U"; return 1; }; g commit -qm "$l/$(basename "$p" .patch)"; }
g reset -q --hard; g checkout -q -B chain p/base
for p in "$D"/upkeep-minor/rows/*.patch; do row upkeep "$p"; done; same chain aa418b7
for p in "$D"/material-minor/rows/*.patch; do row material "$p" || exit 1; done; same chain 67d87c1
for p in "$D"/a11y-minor/rows/*.patch; do row a11y "$p" || exit 1; done; same chain 6d7d260
for p in "$D"/defaults-minor/rows/*.patch; do  # no file is in two rows, so each takes its files from the lane's own tree on the lanes ahead
  grep -E '^diff --git' "$p" | sed -E 's|^diff --git a/.* b/||' | while read -r f; do if g cat-file -e "d677c23:$f" 2>/dev/null; then g checkout -q d677c23 -- "$f"; else g rm -q --cached "$f"; rm -f "$T/$f"; fi; done
  g commit -qm "defaults/$(basename "$p" .patch)"; done; same chain d677c23
for c in dd4554a c46f5aa fed3ea1 a5cf9a6 add466d ff0752e 3a3a3b2; do g cherry-pick "$c" >/dev/null; g commit -q --amend -m "parts/$(g log -1 --format=%s)"; done; same chain p/on-lanes
[ -z "$(g diff --binary p/lanes p/on-lanes | diff - "$D/parts-minor/cure-on-lanes.patch")" ] && echo "parts tree is cure-on-lanes.patch"
for p in "$D"/tile-minor/rows/*.patch; do row tile "$p" || { [ -f "$L/tools/tile.py" ] && python3 "$L/tools/tile.py" "$T" && g add -A && g commit -qm "tile/$(basename "$p" .patch)" || exit 1; }; done
