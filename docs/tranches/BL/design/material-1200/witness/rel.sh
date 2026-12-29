#!/bin/bash
# rel.sh: the lanes ahead, as the 12.0.0 branch has them. Branch `rel` is release/12.0.0's commit without docs/; branch `ahead` is sheets-1200's newest cut over it.
#   sheets-1200 wrote bare `@layer components`, so its patch takes the word `components.glass` first (paths-1200's recipe for a lane cut before it).
#   Its own settlement for its stylesheet: its file whole, in the new layer, under paths-1200's header.
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui; M=$MAIN/docs/tranches/BL/design/material-1200; T=$M/trees/t; R=${1:-$(git -C "$MAIN" rev-parse --short release/12.0.0)}
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=t -c user.email=t@t "$@"; }
trap 'ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "$T/node_modules"' EXIT
gt checkout -q --detach master
( export GIT_INDEX_FILE="$T/.git/rel.index"; rm -f "$GIT_INDEX_FILE"; D=$(mktemp -d "$T/.git/rel.XXXX"); git -C "$MAIN" archive "$R" -- . ':!docs' | tar -x -C "$D"; git --git-dir="$T/.git" --work-tree="$D" add -Af . ; git --git-dir="$T/.git" write-tree > "$T/.git/rel.tree"; rm -r "${D:?}" )
gt branch -f rel "$(gt commit-tree "$(cat "$T/.git/rel.tree")" -m "release/12.0.0 $R")"
gt checkout -q -B ahead rel
S=$M/../sheets-1200/cure-on-ahead.patch; stat -f "%N %Sm" -t "%m-%d %H:%M:%S" "$S" | sed "s#.*/design/##"; shasum -a 256 "$S" | cut -c1-12
sed -E '/^diff --git a\/src\/components\/dock\//,/^diff --git/!s/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/' "$S" > "$T/.git/lay.patch"
gt apply --3way --index --exclude='docs/*' --exclude=src/components/sheet/styles.css "$T/.git/lay.patch" 2>&1 | grep -E 'conflict|error' | sort -u || true
u=$(gt diff --name-only --diff-filter=U); [ -z "$u" ] || { echo "unmerged: $u"; exit 1; }
F=src/components/sheet/styles.css; b=$(grep -A2 "^diff --git a/$F" "$S" | sed -n 's/^index .*\.\.\([0-9a-f]*\).*/\1/p')
git -C "$M/../sheets-1200/trees/w" cat-file -p "$b" > "$T/.git/sheet.css"
python3 - "$T/$F" "$T/.git/sheet.css" <<'P'
import re, sys
rel, new = open(sys.argv[1]).read(), open(sys.argv[2]).read()
head = r" \* %s.*?\n \*\n"
for a, b in ((" \\* WHY PRECOMPILED\\..*?\n \\*\n", " \\* Position, inset, size and z-index are.*?\n \\*\n"), (" \\* EMISSION, stated truthfully.*?\n \\*\n", " \\* It ships as .*?\n \\*\n")):
    (m,), (n,) = re.findall(a, new, flags=re.S), re.findall(b, rel, flags=re.S)
    new = new.replace(m, n)
t, k = re.subn(r"@layer components(\s*\{)", r"@layer components.glass\1", new); assert k == 2, k
open(sys.argv[1], "w").write(t)
P
gt add -A; gt commit -qm "sheets-1200"; gt log --oneline -2
