#!/usr/bin/env bash
# seq.sh: each patch applied to rel alone; the three ready rows applied in turn; the hand-over's
# stacked patch over them; cure.patch alone. Prints each resulting tree id. Ends on rel, clean.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2/lib.sh
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f rel; t "$T" clean -q -fd -e node_modules -- src tests; t "$T" branch -q -D seqtmp 2>/dev/null || true; t "$T" status --short | head -3; }
trap finish EXIT
try() {
  local name=$1; shift
  t "$T" checkout -q -f -B seqtmp rel
  for p in "$@"; do t "$T" apply --check "$REC/$p" || { echo "$name: $p does not apply"; return; }; t "$T" apply "$REC/$p"; done
  t "$T" add -A src tests
  echo "$name: $(t "$T" write-tree | cut -c1-12)"
}
echo "rel tree $(t "$T" rev-parse --short=12 'rel^{tree}') (release/11.2.0 at $(git -C "$REL" rev-parse --short=9 release/11.2.0))"
try wheel rows/sheet-wheel.patch
try armed rows/armed-ctx.patch
try offscrim rows/off-scrim.patch
try handover rows/d15-handover.patch
try "three in turn" rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch
try cure-without-d15 cure-without-d15.patch
try "three then stacked" rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch rows/d15-handover-stacked.patch
try cure cure.patch
for b in wheel armed offscrim handover three cure; do echo "branch $b: $(t "$T" rev-parse --short=12 "$b^{tree}")"; done
cd "$REC" && shasum -a 256 rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch rows/d15-handover.patch rows/d15-handover-stacked.patch cure-without-d15.patch cure.patch
