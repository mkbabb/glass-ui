#!/usr/bin/env bash
# tree.sh: rebuild the critic's branches in trees/crit3 (its own git root): stack, cure,
# rows (the eight row patches in order), shape (the corners patch on the stack) and gate
# (this lane's cure.patch on shape, --3way). Prints each tree hash beside the builder's.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches
L=$D/BL/design/hint-strip-1140
T=$L/trees/crit3
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
c() { git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$1"; }
git -C "$T" checkout -q -f master
for b in stack cure rows shape gate; do git -C "$T" branch -q -D "$b" 2>/dev/null || true; done
git -C "$T" checkout -q -b stack
git -C "$T" apply --index "$D/BL/design/rows-1140/cure.patch"
git -C "$T" apply --index --exclude=src/components/carousel/styles.css "$D/BM/build/bm-3/cure.patch"
git -C "$T" apply --index "$D/BM/build/bm-5/cure.patch"
git -C "$T" apply --index "$D/BM/build/bm-6/cure.patch"
c stack
git -C "$T" checkout -q -b cure
git -C "$T" apply --index "$L/cure.patch"
c cure
git -C "$T" checkout -q -b rows stack
for p in "$L"/rows/*.patch; do git -C "$T" apply --index "$p"; c "$(basename "$p")"; done
git -C "$T" checkout -q -b shape stack
git -C "$T" apply --index "$D/BL/design/shape-1140/cure.patch"
c shape
git -C "$T" checkout -q -b gate shape
if git -C "$T" apply --check "$L/cure.patch" 2>"$L/critique-r3/readings/gate-check.txt"; then echo "gate --check clean"; else echo "gate --check failed:"; cat "$L/critique-r3/readings/gate-check.txt"; fi
git -C "$T" apply --index --3way "$L/cure.patch" 2>&1 | tee "$L/critique-r3/readings/gate-3way.txt"
c gate
for b in stack cure rows shape gate; do echo "$b mine $(git -C "$T" rev-parse "$b^{tree}" | cut -c1-8)"; done
for b in stack cure gate-r3c shape-r3c; do echo "$b builder $(git -C "$L/trees/t" rev-parse "$b^{tree}" | cut -c1-8)"; done
echo "lane lines on the gate equal those on the stack:"
diff <(git -C "$T" diff stack cure | grep '^[-+]' | grep -v '^[-+][-+]') <(git -C "$T" diff shape gate | grep '^[-+]' | grep -v '^[-+][-+]') && echo same
git -C "$T" status --short | head
