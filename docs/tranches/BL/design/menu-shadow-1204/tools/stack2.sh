#!/usr/bin/env bash
# stack2.sh (round 2): how rows/menu-shadow-1120.patch applies with the rows queued for
# rc.5, on release/11.2.0 as read (BASE, default 90cb12268): the five landed (MB-08, GM-12,
# M-26, atlas-minor's rows, the touch-press row), then the four still queued (the atlas
# relay's G-1, the dwell fold, the run-mark lane's gr-1 and r68-1). A scratch tree,
# trees/stk2; each step a commit there, each check a `git apply --check`.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$L/trees/stk2
ME=$L/rows/menu-shadow-1120.patch
BASE=${BASE:-90cb12268}
NAMES=(MB-08 GM-12 M-26 atlas-minor press G-1 dwell gr-1 r68-1)
FILES=($D/sheet-rows/cure.patch $D/dock-rail/rows/GM-12.patch $D/capsule-slot/rows/M-26.patch
  $D/atlas-minor/cure.patch $D/dock-press-1204/rows/press-1120.patch $D/atlas-relay-1204/rows/G-1.patch
  $D/dock-linger/cure.patch $D/run-mark-1205/rows/gr-1-1120.patch $D/run-mark-1205/rows/r68-1-1120.patch)
pf() { local i; for i in "${!NAMES[@]}"; do [ "${NAMES[$i]}" = "$1" ] && echo "${FILES[$i]}"; done; }
for n in "${NAMES[@]}"; do echo "$(shasum -a 256 "$(pf $n)" | cut -c1-16)  $n  $(pf $n | sed "s#^$D/##")"; done
echo "$(shasum -a 256 "$ME" | cut -c1-16)  menu-shadow  rows/menu-shadow-1120.patch"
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
echo "  menu-shadow: $(ok $ME && echo applies || echo 'does NOT apply')"
git -C "$S" apply "$ME"; c menu-shadow ms
echo "on the head + menu-shadow:"
for n in "${NAMES[@]}"; do echo "  $n: $(ok "$(pf $n)" && echo applies || echo 'does not apply')"; done
echo "rc.5's order, each row that applies, then menu-shadow:"
at base
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n" "s-$n"; echo "  + $n"; else echo "  - $n (does not apply here; left out)"; fi; done
echo "  menu-shadow over them: $(ok $ME && echo applies || echo 'does NOT apply')"
git -C "$S" apply "$ME"; c ms-last ml
echo "menu-shadow first, then the same rows:"
at ms
for n in "${NAMES[@]}"; do if ok "$(pf $n)"; then git -C "$S" apply "$(pf $n)"; c "$n after menu-shadow" "m-$n"; echo "  + $n"; else echo "  - $n (does not apply here; left out)"; fi; done
c ms-first mf 2>/dev/null || git -C "$S" tag mf
echo "either order gives the same tree: $([ "$(git -C "$S" rev-parse ml^{tree})" = "$(git -C "$S" rev-parse mf^{tree})" ] && echo yes || echo no) ($(git -C "$S" rev-parse ml^{tree} | cut -c1-8))"
echo "the files menu-shadow shares with a row:"
for n in "${NAMES[@]}"; do
  shared=$(comm -12 <(grep -E '^diff --git' "$(pf $n)" | awk '{print $3}' | sort -u) <(grep -E '^diff --git' "$ME" | awk '{print $3}' | sort -u) | sed 's#^a/##' | tr '\n' ' ')
  [ -n "$shared" ] && echo "  $n: $shared"
done
echo "the stacked tree keeps each menu-shadow line:"
for pat in 'export function keepTriggerPress' 'keepTriggerPress(event, o.trigger());' '@interact-outside="keepTriggerPress($event, dialogRoot.triggerElement.value)"'; do
  echo "  $(grep -rlF -- "$pat" "$S/src" | sed "s#^$S/##" | tr '\n' ' ') <- $pat"
done
