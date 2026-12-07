#!/usr/bin/env bash
# reflow-01.sh: rewrites row 01 so the collapse hand-off's comment keeps rc.5's line that
# names the earlier review (the line stays context, not an added line), then replays rows
# 02 to 04 on it and moves master, r1 and cure to the new head. Same words, same bytes.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ]
F=src/components/dock/GlassDock.vue
R1=$(git -C "$T" rev-list --reverse base..r1 | sed -n 1p)
REST=$(git -C "$T" rev-list --reverse base..r1 | sed -n '2,$p')
git -C "$T" checkout -q --detach "$R1"
python3 - "$T/$F" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
old = """   the dock (critic-3 D-1). Focus on a capsule seat is held the same way: the capsule goes
   inert as the dock folds, so its focus moves to the folded face before it would drop.
   A persistent face has no summary to take focus: its first seat takes it, never the
   capsule's and never the inert copy a reduced-motion fade holds beside it. */"""
new = """   the dock (critic-3 D-1). A persistent face has no summary to take focus: its first
   seat takes it, never the capsule's and never the inert copy a reduced-motion fade
   holds beside it. Focus on a capsule seat is held the same way: the capsule goes inert
   as the dock folds, so its focus moves to the folded face before it would drop. */"""
assert s.count(old) == 1
assert len(old) == len(new)
open(p, "w").write(s.replace(old, new))
PY
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --amend --no-edit -- "$F"
for c in $REST; do git -C "$T" -c user.name=lane -c user.email=lane@local cherry-pick "$c" >/dev/null; done
git -C "$T" branch -f master HEAD
git -C "$T" checkout -q master
git -C "$T" tag -f r1 master >/dev/null
git -C "$T" tag -f cure master >/dev/null
git -C "$T" log --format='%h %d %s' base..r1
