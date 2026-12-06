#!/usr/bin/env bash
# Commits h3 (rel with round 3's hand-over) and makes cure3: three (the three ready rows) with
# h3 on top. Writes rows/d15-handover.patch (rel..h3), rows/d15-handover-stacked.patch
# (three..cure3) and cure.patch (rel..cure3), then checks every route to cure3's tree.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
if [ "$(s "$T" rev-parse --abbrev-ref HEAD)" = h3 ] && [ -n "$(s "$T" status --porcelain)" ]; then
  s "$T" add -A; s "$T" commit -q -m "h3: round 3's hand-over"
fi
echo "h3 $(s "$T" rev-parse --short=12 'h3^{tree}')"
[ -z "$(s "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
s "$T" checkout -q -B cure3 three
if ! s "$T" cherry-pick --no-commit h3 >/dev/null 2>&1; then
  # The wheel row and the hand-over each add a line, side by side, to SheetContent's
  # attribute object: keep both, the wheel's first.
  f=src/components/sheet/SheetContent.vue
  python3 - "$T/$f" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
m = re.search(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", s, re.S)
assert m and s.count("<<<<<<<") == 1, "unexpected conflict shape"
ours, theirs = m.group(1), m.group(2)
keep = ours + "".join(l for l in theirs.splitlines(True) if l not in ours)
s = s[:m.start()] + keep + s[m.end():]
open(p, "w").write(s)
PY
  s "$T" add "$f"
fi
s "$T" status --short
s "$T" commit -q -m "cure3: three + h3"
echo "cure3 $(s "$T" rev-parse --short=12 'cure3^{tree}')"
s "$T" diff rel h3 > "$REC/rows/d15-handover.patch"
s "$T" diff three cure3 > "$REC/rows/d15-handover-stacked.patch"
s "$T" diff rel cure3 > "$REC/cure.patch"
s "$T" diff rel three > "$RD/three-check.patch"
cmp -s "$RD/three-check.patch" "$REC/cure-without-d15.patch" && echo "cure-without-d15.patch = rel..three" || echo "cure-without-d15.patch differs from rel..three"
rm -f "$RD/three-check.patch"
mk() {
  local name=$1; shift
  s "$T" checkout -q -f -B "$name" rel
  for p in "$@"; do
    s "$T" apply --check "$REC/$p" || { echo "$name: $p does not apply"; s "$T" checkout -q -f rel; return; }
    s "$T" apply "$REC/$p"
  done
  s "$T" add -A; s "$T" commit -q -m "$name"
  echo "$name $(s "$T" rev-parse --short=12 "$name^{tree}")"
}
mk r3-h3 rows/d15-handover.patch
mk r3-seq4 rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch rows/d15-handover-stacked.patch
mk r3-cure cure.patch
mk r3-hand-armed rows/armed-ctx.patch rows/d15-handover.patch
mk r3-hand-off rows/off-scrim.patch rows/d15-handover.patch
mk r3-hand-wheel rows/sheet-wheel.patch rows/d15-handover.patch
s "$T" checkout -q -f rel
for p in rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch rows/d15-handover.patch rows/d15-handover-stacked.patch cure-without-d15.patch cure.patch; do
  printf '%s  %s bytes  %s\n' "$(shasum -a 256 "$REC/$p" | cut -c1-64)" "$(wc -c < "$REC/$p" | tr -d ' ')" "$p"
done
s "$T" status --short | head -3
