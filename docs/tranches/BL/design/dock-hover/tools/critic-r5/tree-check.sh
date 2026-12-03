#!/usr/bin/env bash
# tree-check.sh: the merged tree for release/11.1.2 at dc0b47007 and f47c6a164 (before the leave fix), by
# `git merge-tree --write-tree` of release/11.2.0's head with each, the four resolved files and release/11.2.0's four
# orchestrator files put into a throwaway index in the session scratchpad (removed after); then MERGE.md's counts read
# from the replayed tree (trees/critic-r5). The clone's own index, files and refs are not touched; its object store
# gains the blobs. Writes readings/critic-r5/tree-check.log.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
D=$H/trees/critic-r5
LOG=$H/readings/critic-r5/tree-check.log
[ "$(git -C "$D" rev-parse --show-toplevel)" = "$D" ] || { echo "not the clone's top: $D" >&2; exit 2; }
OURS=d515ec44b96cab8ef59556fd3d5ffbd3148f6e67
RESOLVED="src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts src/components/dock/README.md tests/components/custom/dock/GlassDock.persistent-hover.test.ts"
ORCH="package.json package-lock.json CHANGELOG.md .bundle-ratchet"
IDX=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r5-tree.index
trap 'rm -f "$IDX"' EXIT
{
    echo "# $(date '+%Y-%m-%d %H:%M:%S') tree-check.sh"
    for rev in dc0b47007 f47c6a164 7d760cd54; do
        out="$(git -C "$D" merge-tree --write-tree --name-only "$OURS" "$rev" || true)"
        mt="$(printf '%s\n' "$out" | head -1)"
        conflicted="$(printf '%s\n' "$out" | sed -n '2,/^$/p' | sed '/^$/d' | tr '\n' ' ')"
        rm -f "$IDX"
        GIT_INDEX_FILE="$IDX" git -C "$D" read-tree "$mt"
        for p in $RESOLVED; do
            b="$(git -C "$D" hash-object -w "$H/merge/$p")"
            GIT_INDEX_FILE="$IDX" git -C "$D" update-index --add --cacheinfo "100644,$b,$p"
        done
        for p in $ORCH; do
            b="$(git -C "$D" rev-parse "$OURS:$p")"
            GIT_INDEX_FILE="$IDX" git -C "$D" update-index --cacheinfo "100644,$b,$p"
        done
        t="$(GIT_INDEX_FILE="$IDX" git -C "$D" write-tree)"
        echo "$rev: conflicted: $conflicted"
        echo "$rev: resolved $t; against d515ec44b: $(git -C "$D" diff --shortstat "$OURS" "$t")"
    done
    T=$(git -C "$D" write-tree)
    echo "== counts on the replayed index $T"
    echo "useDockState.ts vs rc.3: $(git -C "$D" diff --numstat "$OURS" "$T" -- src/components/dock/composables/useDockState.ts)"
    echo "useDockState.ts vs 11.1.4: $(git -C "$D" diff --numstat 7d760cd54 "$T" -- src/components/dock/composables/useDockState.ts)"
    echo "useDockShellProps.ts vs rc.3: $(git -C "$D" diff --numstat "$OURS" "$T" -- src/components/dock/composables/useDockShellProps.ts)"
    echo "README.md vs rc.3: $(git -C "$D" diff --numstat "$OURS" "$T" -- src/components/dock/README.md)"
    echo "hover file vs 11.1.4: $(git -C "$D" diff --numstat 7d760cd54 "$T" -- tests/components/custom/dock/GlassDock.persistent-hover.test.ts)"
    echo "hover file cases: $(git -C "$D" show "$T:tests/components/custom/dock/GlassDock.persistent-hover.test.ts" | grep -c '^\s*it(')"
    echo "== against round 4's 953beac7 (the files that differ)"
    git -C "$D" diff --stat 953beac7020e8813d7ccd4ec979a44ed8806a9d9 "$T" 2>&1 || echo "(953beac7 not in this object store)"
    echo "== the resolved files beside resolve.sh equal the index's blobs"
    for p in $RESOLVED; do
        echo "$p: $( [ "$(git -C "$D" hash-object "$H/merge/$p")" = "$(git -C "$D" rev-parse ":$p")" ] && echo same || echo DIFFERENT)"
    done
} > "$LOG" 2>&1
cat "$LOG"
