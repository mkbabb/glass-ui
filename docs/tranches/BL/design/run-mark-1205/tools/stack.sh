#!/usr/bin/env bash
# stack.sh [BASE]: how rows/r68-1-1120.patch and rows/gr-1-1120.patch sit with the rows rc.5 lands
# beside them, on release/11.2.0 (BASE, default the head read at round 2's start, 90cb12268):
# GM-12, M-26, the dwell fold and the touch-press row. A scratch tree, trees/stk; each step a
# commit there, each check a `git apply --check`. Deleted by the caller once read.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$L/trees/stk
BASE=${1:-90cb12268}
NAMES=(GM-12 M-26 dwell press)
FILES=($D/dock-rail/rows/GM-12.patch $D/capsule-slot/rows/M-26.patch $D/dock-linger/cure.patch $D/dock-press-1204/rows/press-1120.patch)
OURS=($L/rows/r68-1-1120.patch $L/rows/gr-1-1120.patch)
pf() { local i; for i in "${!NAMES[@]}"; do [ "${NAMES[$i]}" = "$1" ] && echo "${FILES[$i]}"; done; }
for n in "${NAMES[@]}"; do echo "$(shasum -a 256 "$(pf $n)" | cut -c1-16)  $n  $(pf $n | sed "s#^$D/##")"; done
for o in "${OURS[@]}"; do echo "$(shasum -a 256 "$o" | cut -c1-16)  ours  $(basename $o)"; done
[ -e "$S" ] && { echo "exists: $S"; exit 1; }
mkdir -p "$S"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$BASE" ':(exclude)docs' | tar -x -C "$S"
git -C "$S" init -q
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || { echo "not its own root"; exit 1; }
c() { git -C "$S" add -A && git -C "$S" -c user.name=s -c user.email=s@l commit -qm "$1"; git -C "$S" tag "$2"; }
ok() { git -C "$S" apply --check "$1" 2>/dev/null; }
at() { test -d "$S/.git"; git -C "$S" reset -q --hard "$1"; git -C "$S" clean -qfd; }
state() { if ok "$1"; then echo applies; elif git -C "$S" apply -R --check "$1" 2>/dev/null; then echo "already in (reverses)"; else echo "does not apply"; fi; }
c "$BASE" base
echo "on $BASE as it stands:"
for n in "${NAMES[@]}"; do echo "  $n: $(state "$(pf $n)")"; done
for o in "${OURS[@]}"; do echo "  $(basename $o): $(state $o)"; done
echo "ours, then each row that applies:"
for o in "${OURS[@]}"; do git -C "$S" apply "$o"; done; c ours o
for n in "${NAMES[@]}"; do echo "  $n over ours: $(state "$(pf $n)")"; done
echo "each row that applies on the head, then ours:"
at base
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n" "s-$n"; echo "  + $n"; fi; done
for o in "${OURS[@]}"; do echo "  $(basename $o) over them: $(state $o)"; git -C "$S" apply "$o"; done; c rows-then-ours ro
echo "ours first, then the same rows:"
at o
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n after ours" "o-$n"; echo "  + $n"; fi; done
echo "either order gives the same tree: $([ "$(git -C "$S" rev-parse ro^{tree})" = "$(git -C "$S" rev-parse HEAD^{tree})" ] && echo yes || echo no)"
echo "shared files with ours:"
for n in "${NAMES[@]}"; do echo "  $n: $(comm -12 <(grep '^diff --git' "$(pf $n)" | awk '{print $3}' | sort -u) <(cat "${OURS[@]}" | grep '^diff --git' | awk '{print $3}' | sort -u) | tr '\n' ' ')"; done
