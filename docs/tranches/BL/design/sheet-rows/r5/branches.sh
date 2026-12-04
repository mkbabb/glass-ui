#!/usr/bin/env bash
# branches.sh: round 5's commits on mb6o (over mbo) picked onto mb (the plain cut) as mb6 and
# onto mbs (over the surfaces stack) as mb6s. The tree ends on mb6o, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
for pair in mb6:mb mb6s:mbs; do
  b="${pair%%:*}"; from="${pair##*:}"
  t "$T" checkout -q -B "$b" "$from"
  for c in $(t "$T" rev-list --reverse mbo..mb6o); do
    t "$T" cherry-pick "$c" >/dev/null && echo "$b: picked $(t "$T" log --format='%h %s' -1 "$c")"
  done
  echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
done
echo "mb6o tree $(t "$T" rev-parse 'mb6o^{tree}')"
echo "the three branches carry the same change over their bases:"
for pair in mb6:mb mb6s:mbs; do
  b="${pair%%:*}"; from="${pair##*:}"
  diff <(t "$T" diff mbo mb6o | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') <(t "$T" diff "$from" "$b" | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') >/dev/null && echo "  $from..$b = mbo..mb6o (changed lines)" || echo "  $from..$b DIFFERS from mbo..mb6o"
done
t "$T" checkout -q mb6o
