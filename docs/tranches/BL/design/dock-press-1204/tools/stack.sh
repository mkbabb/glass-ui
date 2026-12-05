#!/usr/bin/env bash
# stack.sh: how rows/press-1120.patch applies with the rows rc.5 lands beside it, on
# release/11.2.0 as read (BASE, default 7985347cf, rc.4): MB-08, GM-12, M-26, atlas-minor's remaining rows
# (M-5, M-4, M-11-dialog), the atlas relay's G-1 and the dwell fold. A scratch tree,
# trees/stk; each step is a commit there, each check a `git apply --check`.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$L/trees/stk
PR=$L/rows/press-1120.patch
BASE=${BASE:-7985347cf}
NAMES=(MB-08 GM-12 M-26 atlas-minor G-1 dwell)
FILES=($D/sheet-rows/cure.patch $D/dock-rail/rows/GM-12.patch $D/capsule-slot/rows/M-26.patch
  $D/atlas-minor/cure.patch $D/atlas-relay-1204/rows/G-1.patch $D/dock-linger/cure.patch)
pf() { local i; for i in "${!NAMES[@]}"; do [ "${NAMES[$i]}" = "$1" ] && echo "${FILES[$i]}"; done; }
for n in "${NAMES[@]}"; do echo "$(shasum -a 256 "$(pf $n)" | cut -c1-16)  $n  $(pf $n | sed "s#^$D/##")"; done
echo "$(shasum -a 256 "$PR" | cut -c1-16)  press  rows/press-1120.patch"
[ -e "$S" ] && { echo "exists: $S"; exit 1; }
mkdir -p "$S"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$BASE" ':(exclude)docs' | tar -x -C "$S"
git -C "$S" init -q
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || { echo "not its own root"; exit 1; }
c() { git -C "$S" add -A && git -C "$S" -c user.name=s -c user.email=s@l commit -qm "$1"; git -C "$S" tag "$2"; }
ok() { git -C "$S" apply --check "$1" 2>/dev/null; }
at() { test -d "$S/.git"; git -C "$S" reset -q --hard "$1"; git -C "$S" clean -qfd; }
c "$BASE" base
echo "on the head as it stands ($BASE):"
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then echo "  $n: applies"; elif git -C "$S" apply -R --check "$(pf $n)" 2>/dev/null; then echo "  $n: already in (reverses)"; else echo "  $n: does not apply"; fi; done
echo "  press: $(ok $PR && echo applies || echo 'does NOT apply')"
git -C "$S" apply "$PR"; c press p
echo "on the head + press:"
for n in "${NAMES[@]}"; do echo "  $n: $(ok "$(pf $n)" && echo applies || echo 'does not apply')"; done
echo "rc.5's order, each row that applies, then press:"
at base
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n" "s-$n"; echo "  + $n"; else echo "  - $n (does not apply here; left out)"; fi; done
echo "  press over them: $(ok $PR && echo applies || echo 'does NOT apply')"
git -C "$S" apply "$PR"; c press-last pl
echo "press first, then the same rows:"
at p
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n after press" "p-$n"; echo "  + $n"; else echo "  - $n (does not apply here; left out)"; fi; done
c press-first pf || true
echo "either order gives the same tree: $([ "$(git -C "$S" rev-parse pl^{tree})" = "$(git -C "$S" rev-parse HEAD^{tree})" ] && echo yes || echo no) ($(git -C "$S" rev-parse pl^{tree} | cut -c1-8))"
