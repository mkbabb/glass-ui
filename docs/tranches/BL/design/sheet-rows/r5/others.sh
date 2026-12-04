#!/usr/bin/env bash
# others.sh: the other lanes' patches that could meet MB-08, as they stand: dock-rail's rows and
# cure, the ports-1112 patches that touch a sheet, dialog or overlay file, phone-register's cure
# and repin-leave's landing form. Each checked on the head (rel), on the plain cut (mb6) and over
# row 203 (mb6o), in a private index over trees/sr5's objects; no tree's files touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
IDX="$R5/readings/.idx-others"
H="${H:-rel}"; M="${M:-mb6}"; O="${O:-mb6o}"
on() { rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$1"
  if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$2" 2>/dev/null; then echo applies
  elif GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check -R "$2" 2>/dev/null; then echo "in it"
  else echo "fails"; fi; rm -f "$IDX"; }
files() { grep -E '^diff --git' "$1" | sed 's#^diff --git a/\([^ ]*\) .*#\1#' | tr '\n' ' '; }
echo "== dock-rail"
for p in "$BL"/design/dock-rail/rows/*.patch "$BL"/design/dock-rail/cure.patch; do
  [ -f "$p" ] || continue
  echo "$(basename "$p") $(shasum -a 256 "$p" | cut -c1-8): $H $(on "$H" "$p"); $M $(on "$M" "$p"); $O $(on "$O" "$p"); sheet files: $(files "$p" | tr ' ' '\n' | grep -c -E 'components/(sheet|dialog)/|_shared/overlay' || true)"
done
echo "== ports-1112 patches that touch a sheet, dialog or overlay file"
find "$BL/design/ports-1112" -name '*.patch' -newer "$BL/design/ports-1112" -o -name '*.patch' | sort -u | while read -r p; do
  n=$(files "$p" | tr ' ' '\n' | grep -c -E 'components/(sheet|dialog)/|_shared/overlay' || true)
  [ "$n" -gt 0 ] || continue
  echo "${p#$BL/design/ports-1112/} $(shasum -a 256 "$p" | cut -c1-8): $H $(on "$H" "$p"); $M $(on "$M" "$p")"
done
echo "== phone-register and repin-leave"
for p in "$BL/design/phone-register/cure.patch" "$BL/design/repin-leave/landing.patch"; do
  echo "$(basename "$(dirname "$p")")/$(basename "$p") $(shasum -a 256 "$p" | cut -c1-8): $H $(on "$H" "$p"); $M $(on "$M" "$p"); $O $(on "$O" "$p")"
done
