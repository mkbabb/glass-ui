#!/usr/bin/env bash
# stack-m26.sh (after stack.sh): M-26 as it stands applies nowhere (its dockMorphMeasure.ts
# hunks), so its two files the cure also touches, useDockState.ts and README.md, are read
# alone with --include, before and after the cure; then the dock suite and the src type
# check run on MB-08, GM-12, atlas-minor and the cure (mbgac) with M-26's two files on top.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
S=$L/trees/stk; M26=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/rows/M-26.patch; CU=$L/cure.patch
I="--include=src/components/dock/composables/useDockState.ts --include=src/components/dock/README.md"
test -d "$S/.git"
at() { git -C "$S" reset -q --hard "$1"; git -C "$S" clean -qfd -e node_modules; }
echo "M-26's useDockState.ts and README.md hunks alone:"
for t in am amc mbga mbgac; do at $t; if git -C "$S" apply --check $I "$M26" 2>/dev/null; then echo "  on $t: apply"; else echo "  on $t: do NOT apply"; fi; done
at mbga; git -C "$S" apply $I "$M26"
if git -C "$S" apply --check "$CU" 2>/dev/null; then echo "  the cure over them (on mbga): applies"; else echo "  the cure over them (on mbga): does NOT apply"; fi
git -C "$S" apply "$CU"; git -C "$S" add -A; A=$(git -C "$S" write-tree)
at mbgac; git -C "$S" apply $I "$M26"; git -C "$S" add -A; B=$(git -C "$S" write-tree)
echo "  either order gives the same tree: $([ "$A" = "$B" ] && echo yes || echo no) ($(echo $A | cut -c1-8))"
