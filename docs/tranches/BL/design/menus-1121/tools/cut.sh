#!/usr/bin/env bash
# cut.sh: one patch per row commit on the cure tree's master (and the routed branch), the combined
# cure.patch, and an apply check of each row alone over the base tree. Writes only under rows/ and the
# record folder.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
T=$L/trees/cure
B=$L/trees/base
ROOT=8aef978
[ -d "$T/.git" ] && [ -d "$B/.git" ]
rm -f "$L"/rows/*.patch
cut_range() { # <from> <to>
  git -C "$T" log --reverse --format='%H %s' "$1..$2" | while read -r h s; do
    id=${s%%:*}; id=${id%% *}
    slug=$(printf '%s' "${s#*: }" | tr 'A-Z' 'a-z' | tr -cs 'a-z0-9' '-' | cut -c1-48 | sed 's/-$//')
    f="$L/rows/$id-$slug.patch"
    git -C "$T" format-patch -1 --stdout --no-signature "$h" > "$f"
    if git -C "$B" apply --check "$f" 2>/dev/null; then alone=alone; else alone=stacked; fi
    printf '%s\t%s\t%s\t%s\n' "$id" "$alone" "$(shasum -a 256 "$f" | cut -c1-16)" "$(basename "$f")"
  done
}
echo "== ready rows (master)"; cut_range $ROOT master
echo "== routed (routed over master)"; cut_range master routed
git -C "$T" diff --binary $ROOT master > "$L/cure.patch"
git -C "$B" apply --check "$L/cure.patch" && echo "cure.patch applies over the base: $(shasum -a 256 "$L/cure.patch" | cut -c1-16)"
