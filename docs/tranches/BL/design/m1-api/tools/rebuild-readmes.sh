#!/usr/bin/env bash
# Replays the rows over the stack in trees/r1, giving each row its README text as it lands.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api/trees/r1
S=${1:?readme text dir}
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
git -C "$T" branch -f rows-old rows
git -C "$T" checkout -q -B rebuild stack
put() { mkdir -p "$(dirname "$T/$2")"; cp "$S/$1" "$T/$2"; git -C "$T" add "$2"; }
for c in $(git -C "$T" rev-list --reverse stack..rows-old); do
  subj=$(git -C "$T" log -1 --format=%s "$c")
  if ! $G cherry-pick "$c" >/dev/null 2>&1; then
    for p in $(git -C "$T" diff --name-only --diff-filter=U); do
      case "$subj:$p" in
        G-CH-1*:src/components/command/README.md) cp "$S/cmd-gch1.md" "$T/$p" ;;
        *) git -C "$T" show "$c:$p" > "$T/$p" ;;
      esac
      git -C "$T" add "$p"
    done
    GIT_EDITOR=true $G cherry-pick --continue >/dev/null
  fi
  case "$subj" in
    G-RC1-4*) put cmd1.md src/components/command/README.md ;;
    G-RC1-5*) put cmd2.md src/components/command/README.md ;;
    M-18*) put tip1.md src/components/tooltip/README.md ;;
    T-30*) put tip2.md src/components/tooltip/README.md ;;
    M-20*) put cmd3.md src/components/command/README.md; put dlg-m20.md src/components/dialog/README.md ;;
    T-33*) put alert.md src/components/alert/README.md; put skeleton.md src/components/skeleton/README.md; put accordion.md src/components/accordion/README.md ;;
    *) ;;
  esac
  git -C "$T" diff --cached --quiet || $G commit -q --amend --no-edit
  echo "ok $(git -C "$T" log -1 --format='%h %s' | cut -c1-60)"
done
git -C "$T" diff --stat rows-old rebuild
