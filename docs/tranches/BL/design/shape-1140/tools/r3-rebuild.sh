#!/usr/bin/env bash
# r3-rebuild.sh: round 3's cure. Replays round 2's rows (stack..cure) onto a new branch
# cure3 in the lane's one tree, amending the five rows round 3 changes (tools/r3-edit.py):
# R-6 (the pill line's comment), R-2 (the menu row and the Command's relay), R-21 and R-26 (README lines) and the canon
# row (DESIGN.md). A cherry-pick that stops on a conflict is resolved by r3-edit.py resolve
# (the row as it was written, with round 3's earlier edits applied again). Every git call is
# git -C on the tree's absolute path, checked first.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
T="$L/trees/t"
test -d "$T/.git" || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 2; }
E="python3 -I $L/tools/r3-edit.py"
export GIT_EDITOR=true
git -C "$T" checkout -q -B cure3 stack
DONE=""
for c in $(git -C "$T" rev-list --reverse stack..cure); do
    s=$(git -C "$T" log -1 --format=%s "$c")
    if ! git -C "$T" cherry-pick "$c" > /dev/null 2>&1; then
        echo "conflict at ${c:0:7}: $(git -C "$T" diff --name-only --diff-filter=U | tr '\n' ' ')"
        $E resolve "$c" "${DONE:-none}"
        git -C "$T" -c core.editor=true cherry-pick --continue > /dev/null
    fi
    step=""
    case "$s" in
        "R-6: "*) step=r6 ;;
        "R-2: "*) step=r2 ;;
        "R-21: "*) step=r21 ;;
        "R-26: "*) step=r26 ;;
        "Canon: "*) step=canon ;;
    esac
    if [ -n "$step" ]; then
        $E apply "$step"
        git -C "$T" add -A
        msg=$(git -C "$T" log -1 --format=%B)
        if [ "$step" = r2 ]; then
            msg="R-2: every control reads --radius-control; the Chip gains shape=rounded as its default, pill keeps --radius-pill, icon takes the control corner; a menu row is bounded by its plate's relay"
        fi
        git -C "$T" commit -q --amend -m "$msg"
        DONE="$DONE,$step"
    fi
    echo "$(git -C "$T" log -1 --format='%h %s' | cut -c1-110)"
done
echo "cure3 tree $(git -C "$T" rev-parse --short 'cure3^{tree}')"
git -C "$T" diff --stat cure cure3
