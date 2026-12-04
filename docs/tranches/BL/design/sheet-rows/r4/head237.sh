#!/usr/bin/env bash
# head237.sh: release/11.2.0 moved to 237e9fa69 at 08:01 (three slider commits, one comment in
# detents/use.ts). Branch rel2 (rel with that move, docs left out as in the archive), then each
# MB-08 cut over it three-way: mb5 (rel2 + mb-08.patch), r2032 (rel2 + r203), mb5o (r2032 +
# mb-08.over-r203.patch), st3 (rel2 + the surfaces nine as they stand), mb5s (st3 +
# mb-08.over-surfaces.patch). Checks each new tree against the old one moved by the same diff,
# then the sheet, dialog and slider units on mb5, mb5o and mb5s. The tree ends on mb4, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
trap 't "$T" checkout -q mb4' EXIT
NEW=237e9fa69c623a82a0dc0c17b86b02715cbc8818; OLD=49cc730eaeea2a111e50fcf9718c11bf53bab700
date '+%F %T'
echo "release/11.2.0 now $(git -C "$REL" rev-parse release/11.2.0)"
git -C "$REL" log --oneline "$OLD..$NEW" | cat
MOVE="$R4/readings/.move-237.patch"
git -C "$REL" diff --binary "$OLD" "$NEW" -- . ':!docs' > "$MOVE"
t "$T" checkout -q -B rel2 rel
t "$T" apply "$MOVE"; t "$T" add -A; t "$T" commit -q -m "archive $NEW (the head moved)"
# rel2 against the head's own tree, docs left out
diff <(git -C "$REL" ls-tree -r "$NEW" | grep -v -E $'\t"?docs/') <(t "$T" ls-tree -r rel2) > "$R4/readings/.rel2-vs-head" && echo "rel2 = 237e9fa69 without docs" || { echo "rel2 differs from the head:"; head "$R4/readings/.rel2-vs-head"; }
diff <(git -C "$REL" ls-tree -r "$OLD" | grep -v -E $'\t"?docs/') <(t "$T" ls-tree -r rel) > /dev/null && echo "rel = 49cc730ea without docs"
mk() { # mk <branch> <from> <msg> <patch> [-3]
  local b="$1" from="$2" msg="$3" p="$4"; shift 4
  t "$T" checkout -q -B "$b" "$from"
  if t "$T" apply --check "$p" 2>/dev/null; then t "$T" apply "$p"; echo "$b: $(basename "$p") plain"
  else t "$T" apply -3 "$p" 2>&1 | sed 's/^/  /'; echo "$b: $(basename "$p") three-way"; fi
  [ -z "$(t "$T" diff --name-only --diff-filter=U)" ] || { echo "conflict on $b"; exit 3; }
  t "$T" add -A; t "$T" commit -q -m "$msg"
}
mk mb5 rel2 "mb-08 over 237e9fa69" "$SR/rows/mb-08.patch"
mk r2032 rel2 "surfaces r203 over 237e9fa69" "$SU/r203.patch"
mk mb5o r2032 "mb-08 over r203 over 237e9fa69" "$SR/rows/mb-08.over-r203.patch"
t "$T" checkout -q -B st3 rel2
for r in 85 67 65 71 68 203 167 218 86; do
  p="$SU/r$r.patch"; echo "r$r $(shasum -a 256 "$p" | cut -c1-16) $(stat -f %Sm -t %H:%M "$p")"
  if t "$T" apply --check "$p" 2>/dev/null; then t "$T" apply "$p"; else echo "  r$r three-way"; t "$T" apply -3 "$p"; fi
  t "$T" add -A; t "$T" commit -q -m "surfaces r$r"
done
mk mb5s st3 "mb-08 over the surfaces stack over 237e9fa69" "$SR/rows/mb-08.over-surfaces.patch"
# each new branch is its old one moved by the head's diff alone: diff(old, new) = diff(rel, rel2)
# outside the index lines and hunk headers (MB-08 shifts the lines the move touches)
same() { # same <old> <new>
  if diff <(t "$T" diff rel rel2 | grep -v -E '^(index |@@)') <(t "$T" diff "$1" "$2" | grep -v -E '^(index |@@)') > /dev/null; then echo "$2 = $1 moved by the head's diff"
  else echo "$2 is not $1 moved by the head's diff:"; diff <(t "$T" diff rel rel2 | grep -v -E '^(index |@@)') <(t "$T" diff "$1" "$2" | grep -v -E '^(index |@@)') | head -30 || true; fi
}
same mb4 mb5
same mb4o mb5o
same mb4s2 mb5s
for b in rel2 mb5 r2032 mb5o st3 mb5s; do echo "$b tree $(t "$T" rev-parse "$b^{tree}")"; done
for b in mb5 mb5o mb5s; do
  t "$T" checkout -q "$b"
  echo "== units on $b ($(date +%T))"
  (cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/ui/slider 2>&1 | grep -E '×|FAIL|Tests |Test Files' | head -20) || true
done
rm -f "$MOVE" "$R4/readings/.rel2-vs-head"
