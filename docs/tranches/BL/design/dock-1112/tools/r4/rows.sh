#!/usr/bin/env bash
# rows.sh: branch r4 in trees/d1, from h1121 (release/11.2.1's head without docs/):
# round 3's twelve rows replayed (tag r4-replay holds them unchanged), with round 4's
# changes folded into rows 01 and 04 (edit-row01.py, edit-row04.py) and row 12 rebuilt
# over the new row 01 (edit-row12.py, on row 12's round-3 files). Tag r4-d is the cure.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
[ -z "$(gt status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
R=($(gt rev-list --reverse h1121..r4-replay))
[ ${#R[@]} = 12 ]
pick() { gt cherry-pick "$1" >/dev/null; }
gt checkout -q -B r4 h1121
pick "${R[0]}"; python3 "$D/tools/r4/edit-row01.py" "$T/src/components/dock/styles/capsule.css"
gt commit -q -a --amend --no-edit
pick "${R[1]}"; pick "${R[2]}"
pick "${R[3]}"; python3 "$D/tools/r4/edit-row04.py" "$T/src/components/dock/GlassDock.vue" "$T/tests/components/custom/dock/GlassDock.press-focus.test.ts"
gt commit -q -a --amend --no-edit
for i in 4 5 6 7 8 9; do pick "${R[$i]}"; done
F12=(src/components/dock/styles/capsule.css src/components/dock/styles/run.css tests/components/custom/dock/g-dock-lattice.test.ts)
[ "$(gt diff --name-only "${R[10]}^" "${R[10]}" | sort | tr '\n' ' ')" = "$(printf '%s\n' "${F12[@]}" | sort | tr '\n' ' ')" ]
gt checkout -q "${R[10]}" -- "${F12[@]}"
python3 "$D/tools/r4/edit-row12.py" "${F12[@]/#/$T/}"
gt add -- "${F12[@]}"
gt commit -q -C "${R[10]}"
pick "${R[11]}"
gt tag -f r4-d >/dev/null
gt log --oneline -13
