#!/usr/bin/env bash
# replay.sh: merge/resolve.sh replayed in a fresh scratch clone (trees/r5-replay, made by setup.sh without a merge):
# release/11.2.0 at d515ec44b merged with release/11.1.2 at 7d760cd54, resolved; then that merge aborted and the merge
# with dc0b47007 run and resolved. Each resolve.sh prints the staged tree beside MERGE.md's. Every git command runs as
# `git -C` on the clone's own top, checked first. Never commits. Writes readings/build-r5/replay.log.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
D=$H/trees/r5-replay
LOG=$H/readings/build-r5/replay.log
{
    echo "# $(date '+%Y-%m-%d %H:%M:%S') replay.sh"
    echo "release/11.2.0 $(git -C /Users/mkbabb/Programming/glass-ui rev-parse release/11.2.0), release/11.1.2 $(git -C /Users/mkbabb/Programming/glass-ui rev-parse release/11.1.2)"
    "$H/tools/build-r5/setup.sh" r5-replay d515ec44b
    [ "$(git -C "$D" rev-parse --show-toplevel)" = "$D" ] || { echo "not the clone's top: $D"; exit 2; }
    for theirs in 7d760cd54 dc0b47007; do
        echo "== merge $theirs"
        if git -C "$D" rev-parse -q --verify MERGE_HEAD > /dev/null; then git -C "$D" merge --abort; fi
        rc=0
        git -C "$D" merge --no-commit --no-ff "$theirs" > /dev/null 2>&1 || rc=$?
        echo "merge exit $rc; unmerged: $(git -C "$D" diff --name-only --diff-filter=U | tr '\n' ' ')"
        "$H/merge/resolve.sh" "$D" | tail -2
    done
    git -C "$D" merge --abort
    echo "aborted; HEAD $(git -C "$D" rev-parse --short HEAD), status: $(git -C "$D" status --short --untracked-files=no | wc -l | tr -d ' ') changed"
} > "$LOG" 2>&1
cat "$LOG"
