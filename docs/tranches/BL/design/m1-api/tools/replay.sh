#!/usr/bin/env bash
# replay.sh: replays the rows over the stack in trees/r1; after each row, runs tools/fix/<row>.py on the
# tree when one exists and folds the change into that row. Conflicts take the row's own version.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
git -C "$T" branch -f rows-old rows
git -C "$T" checkout -q -B rebuild stack
for c in $(git -C "$T" rev-list --reverse stack..rows-old); do
  subj=$(git -C "$T" log -1 --format=%s "$c")
  key=${subj%% *}
  if ! $G cherry-pick "$c" >/dev/null 2>&1; then
    for p in $(git -C "$T" diff --name-only --diff-filter=U); do
      git -C "$T" show "$c:$p" > "$T/$p"; git -C "$T" add "$p"; echo "  took $key's $p"
    done
    GIT_EDITOR=true $G cherry-pick --continue >/dev/null
  fi
  if [ -f "$D/tools/fix/$key.py" ]; then
    python3 "$D/tools/fix/$key.py" "$T"
    git -C "$T" add -A
    git -C "$T" diff --cached --quiet || $G commit -q --amend --no-edit
  fi
  echo "ok $(git -C "$T" log -1 --format='%h %s' | cut -c1-60)"
done
git -C "$T" diff --stat rows-old rebuild
