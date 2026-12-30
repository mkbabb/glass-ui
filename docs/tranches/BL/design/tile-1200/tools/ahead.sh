#!/bin/bash
# ahead.sh: trees/a, a second checkout of trees/t's history, on branch `ahead`, is the base with sheets-1200, material-1200 and restraint-1200's newest cuts, in merge order.
# (Paths, names, scroll, corners and overlay are in the base.) Prints each patch's time. sheets' cut needs the layer's new name and one hunk
# by hand (its text is in a CHANGELOG file of its own, as is restraint's), as restraint-1200's own ahead.sh does it.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; T=$S/tile-1200/trees/a; X=$S/tile-1200/trees/x
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
g checkout -q -B ahead "$(g rev-list --max-parents=0 HEAD)"; mkdir -p "$X"
sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/' "$S/sheets-1200/cure-on-ahead.patch" > "$X/sheets.patch"
for l in sheets material restraint; do
    p="$S/$l-1200/cure-on-ahead.patch"; stat -f "$l-1200 cure-on-ahead.patch %Sm" -t "%Y-%m-%d %H:%M:%S" "$p"; shasum -a 256 "$p" | cut -c1-12
    [ $l = sheets ] && p="$X/sheets.patch"
    if [ $l = sheets ]; then
        g apply --reject "$p" 2>&1 | grep Rejected || true
        # its cut of 23:03 brings that hunk itself; an older one needs it by hand
        if [ -e "$T/src/components/dialog/styles.css.rej" ]; then python3 - "$T/src/components/dialog/styles.css" <<'P'
import sys
p = sys.argv[1]; s = open(p).read(); a = "            transition: var(--_plate-fade) !important;"
assert s.count(a) == 1
open(p, "w").write(s.replace(a, "            transition:\n                var(--_plate-fade), var(--_sheet-legs, opacity 0s),\n                var(--_sheet-fade-leg, opacity 0s) !important;"))
P
        rm "$T/src/components/dialog/styles.css.rej"; fi
        if g status --porcelain | grep '\.rej$'; then echo "more rejects above"; exit 1; fi
    else g apply --3way --index $([ $l = restraint ] && echo --exclude=CHANGELOG.md) "$p" 2>&1 | grep -E "conflict|error" | sort -u || true; fi
    if g diff --name-only --diff-filter=U | grep .; then echo "conflicts above, in $l"; exit 1; fi
    g add -A; g commit -qm "$l-1200"
done
g log --oneline -4
