#!/usr/bin/env bash
# branches.sh: round 6's commit on mb7o (over mbo) picked onto mb (the plain cut) as mb7 and
# onto mbs (over the surfaces stack) as mb7s. The tree ends on mb7o, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
for pair in mb7:mb mb7s:mbs; do
  b="${pair%%:*}"; from="${pair##*:}"
  t "$T" checkout -q -B "$b" "$from"
  for c in $(t "$T" rev-list --reverse mbo..mb7o); do
    t "$T" cherry-pick "$c" >/dev/null && echo "$b: picked $(t "$T" log --format='%h %s' -1 "$c")"
  done
  echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
done
echo "mb7o tree $(t "$T" rev-parse 'mb7o^{tree}')"
echo "the three branches carry the same change over their bases:"
for pair in mb7:mb mb7s:mbs; do
  b="${pair%%:*}"; from="${pair##*:}"
  diff <(t "$T" diff mbo mb7o | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') <(t "$T" diff "$from" "$b" | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') >/dev/null && echo "  $from..$b = mbo..mb7o (changed lines)" || echo "  $from..$b DIFFERS from mbo..mb7o"
done
t "$T" checkout -q mb7o
