#!/usr/bin/env bash
# stack.sh: the critic's round-2 stack. rc.5's rows as the train lists them at 01:30 (the sheet
# row, the dock's reduced-motion fade, the capsule slot, atlas-minor's rows, the dwell fold;
# G-1 moved to 11.2.1 at 00:54) on 7985347cf, in that order, then the press patch; and the
# press patch first with the same rows over it. Tree trees/k2stk, its own git root.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$L/trees/k2stk
PR=$L/rows/press-1120.patch
ROWS=($D/sheet-rows/cure.patch $D/dock-rail/rows/GM-12.patch $D/capsule-slot/rows/M-26.patch $D/atlas-minor/cure.patch $D/dock-linger/cure.patch)
for f in "${ROWS[@]}" "$PR"; do echo "$(shasum -a 256 "$f" | cut -c1-16)  ${f#$D/}"; done
[ -e "$S" ] && { echo "exists: $S"; exit 1; }
mkdir -p "$S"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive 7985347cf ':(exclude)docs' | tar -x -C "$S"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$S/node_modules"
git -C "$S" init -q
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || { echo "not its own root"; exit 1; }
c() { git -C "$S" add -A -- . ':(exclude)node_modules' && git -C "$S" -c user.name=k -c user.email=k@l commit -qm "$1"; git -C "$S" tag "$2"; }
at() { test -d "$S/.git" && git -C "$S" reset -q --hard "$1" && git -C "$S" clean -qfd -e node_modules; }
c base base
echo "rc.5 order, then press:"
for f in "${ROWS[@]}"; do if git -C "$S" apply --check "$f" 2>/dev/null; then git -C "$S" apply "$f"; c "${f#$D/}" "r$RANDOM"; echo "  + ${f#$D/}"; else echo "  - ${f#$D/} DOES NOT APPLY"; fi; done
git -C "$S" apply --check "$PR" && git -C "$S" apply "$PR" && c press pl && echo "  + press"
TL=$(git -C "$S" rev-parse pl^{tree})
echo "press first, then the rows:"
at base
git -C "$S" apply "$PR"; c press-first pf
for f in "${ROWS[@]}"; do if git -C "$S" apply --check "$f" 2>/dev/null; then git -C "$S" apply "$f"; c "${f#$D/} after press" "q$RANDOM"; echo "  + ${f#$D/}"; else echo "  - ${f#$D/} DOES NOT APPLY"; fi; done
echo "same tree either order: $([ "$TL" = "$(git -C "$S" rev-parse HEAD^{tree})" ] && echo yes || echo no) (${TL:0:8})"
git -C "$S" diff --stat base HEAD | tail -1
