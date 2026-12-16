#!/usr/bin/env bash
# apply-checks.sh: the rows and cure.patch against v11.3.0, the unit rows against v11.3.0's
# source, and cure.patch against the mix-crash lane's latest patch (--check, then --3way);
# the tree ends at v11.3.0 + cure.patch. Run INSIDE a guarded run.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
MX=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch
out=${APPLY_OUT:-$L/apply-checks.txt}
R=(1-pill-edge 2-table-ink 3-placeholder 4-error-red 5-dialog-red 6-unit-rows 7-unit-dialog-red 8-button-ink 9-ratchet)
unit() { (cd "$T" && node node_modules/vitest/vitest.mjs run tests/styles/contrast-computed.test.ts tests/styles/token-graph.test.ts --maxWorkers=2 2>&1 | grep -E '^ +× |Tests ' || true); }
{
  echo "$(date '+%F %T') apply checks"
  echo "mix-crash patch: $(stat -f '%Sm' -t '%F %T' "$MX"), $(wc -c < "$MX" | tr -d ' ') B, sha256 $(shasum -a 256 "$MX" | cut -c1-16)"
  state
  for r in "${R[@]}"; do
    git -C "$T" apply --check "$D/rows/$r.patch"
    echo "v11.3.0 + $r alone: applies"
  done
  git -C "$T" apply --check "$D/cure.patch"
  echo "v11.3.0 + cure.patch: applies"
  state "$D/rows/6-unit-rows.patch" "$D/rows/7-unit-dialog-red.patch" "$L/unit-button.diff"
  echo "the unit rows on v11.3.0's source (rows 6 and 7, and row 8's test alone): the rows they add are red there"
  unit
  rows=(); for r in 1-pill-edge 2-table-ink 3-placeholder 4-error-red 6-unit-rows 8-button-ink 9-ratchet; do rows+=("$D/rows/$r.patch"); done
  state "${rows[@]}"
  echo "every row but 5 and 7 (the Dialog's red and its test left out): the two unit files"
  unit
  rows=(); for r in "${R[@]}"; do rows+=("$D/rows/$r.patch"); done
  state "${rows[@]}"
  git -C "$T" diff HEAD > "$L/rows-stacked.diff"
  cmp -s "$L/rows-stacked.diff" "$D/cure.patch" && echo "rows 1-9 in order == cure.patch: identical diff"
  state "$MX"
  git -C "$T" apply --check "$D/cure.patch"
  echo "mix-crash latest + cure.patch --check: applies"
  # --3way implies --index: the index is refreshed first and put back after
  git -C "$T" update-index -q --refresh || true
  git -C "$T" apply --3way "$D/cure.patch"
  echo "mix-crash latest + cure.patch --3way: applied, no conflict"
  git -C "$T" reset -q
  echo "$D/cure.patch" >> "$S"
  git -C "$T" diff HEAD --stat | tail -1
  echo "the two unit files on the stack:"
  unit
  state "$D/cure.patch"
  echo "tree ends at v11.3.0 + cure.patch"
} 2>&1 | tee "$out"
