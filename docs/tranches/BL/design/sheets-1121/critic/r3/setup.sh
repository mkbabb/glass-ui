#!/usr/bin/env bash
# setup.sh: trees/k3, a git archive of release/11.2.0 (as read at the round's start) without
# docs/, its own git root, node_modules linked to the main checkout; one branch per patch.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r3/lib.sh
BASE=$(git -C "$REL" rev-parse release/11.2.0)
echo "base release/11.2.0 = $BASE ($(git -C "$REL" log -1 --format=%s "$BASE" | cut -c1-60))"
[ ! -e "$K" ] || { echo "refused: $K exists" >&2; exit 9; }
mkdir -p "$K"
git -C "$REL" archive --format=tar "$BASE" -- . ':(exclude)docs' | tar -x -C "$K"
ln -s "$MAIN/node_modules" "$K/node_modules"
git -C "$K" init -q -b rel
printf 'node_modules\ndist\n' > "$K/.git/info/exclude"
k "$K" add -A
k "$K" commit -q -m "release/11.2.0 at $BASE"
branch() { # branch <name> <from> <patch...>
  local name=$1 from=$2; shift 2
  k "$K" checkout -q -B "$name" "$from"
  for p in "$@"; do k "$K" apply --check "$p" && k "$K" apply "$p" || { echo "$name: $p does not apply"; return 1; }; done
  k "$K" add -A; k "$K" commit -q -m "$name"
  echo "$name $(k "$K" rev-parse --short=12 "$name^{tree}")"
}
echo "rel $(k "$K" rev-parse --short=12 'rel^{tree}')"
branch wheel rel "$REC/rows/sheet-wheel.patch"
branch armed rel "$REC/rows/armed-ctx.patch"
branch offscrim rel "$REC/rows/off-scrim.patch"
branch three rel "$REC/cure-without-d15.patch"
branch seq3 rel "$REC/rows/sheet-wheel.patch" "$REC/rows/armed-ctx.patch" "$REC/rows/off-scrim.patch"
branch h3 rel "$REC/rows/d15-handover.patch"
branch cure3 rel "$REC/cure.patch"
branch seq4 seq3 "$REC/rows/d15-handover-stacked.patch"
branch h3armed armed "$REC/rows/d15-handover.patch"
branch h3off offscrim "$REC/rows/d15-handover.patch"
k "$K" checkout -q -B h3wheel wheel
k "$K" apply --check "$REC/rows/d15-handover.patch" 2>&1 | head -3 || true
k "$K" checkout -q rel; k "$K" branch -D h3wheel -q
ls "$REC/rows/r2"
for p in "$REC"/rows/r2/*.patch; do echo "r2: $(basename "$p")"; done
branch handover2 rel "$REC/rows/r2/d15-handover.patch" || true
k "$K" checkout -q rel
k "$K" status --short | head -3
echo "diff stacked vs plain (+/- lines):"
diff <(grep -E '^[+-][^+-]' "$REC/rows/d15-handover.patch" | sort) <(grep -E '^[+-][^+-]' "$REC/rows/d15-handover-stacked.patch" | sort) && echo "same lines"
