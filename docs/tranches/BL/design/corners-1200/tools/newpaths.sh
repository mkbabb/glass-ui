#!/usr/bin/env bash
# newpaths.sh <old> <new>: when paths-1200 is cut again and names-1200's and scroll-1200's cuts are not, their patches no longer lie on
# it. This takes ahead<old> and onahead<old> of trees/t and lays only what paths-1200 changed between its two cuts under them, as
# ahead<new> and onahead<new>. tools/newpaths.py settles the conflicts. Used once, 8 to 9, for the cut of 2026-12-29 00:22:32.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t; o=$1 n=$2
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local -c merge.conflictstyle=diff3 "$@"; }
settle() { python3 "$S/tools/newpaths.py" "$T" "$@"; if grep -rlE '^(<<<<<<<|>>>>>>>)' "$T/src" "$T/tests" "$T"/*.ts; then echo "markers left in the files above"; exit 1; fi; gt add -A; }
was=$(gt log --format=%h --grep='^paths-1200' -1 "ahead$o")
gt checkout -q -B "paths$n" base; gt apply --index --exclude='docs/*' "$S/../paths-1200/cure.patch"; gt commit -qm "paths-1200"
new=$(gt commit-tree "paths$n^{tree}" -p "$was" -m "paths-1200, over its last cut")
gt checkout -q -B "ahead$n" "ahead$o"; gt merge --no-commit --no-ff "$new" || true
if [ -e "$T/src/components/handmark/HandMark.vue" ]; then gt rm -qf src/components/handmark/HandMark.vue; fi # names-1200 takes it out
settle; gt commit -qm "paths-1200 cut again, under names-1200 and scroll-1200"
gt checkout -q -B "onahead$n" "ahead$n"; gt merge --no-commit --no-ff "onahead$o" || true
settle lane; gt commit -qm "corners-1200 on the lanes ahead"; gt checkout -q master
