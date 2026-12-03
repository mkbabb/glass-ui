#!/usr/bin/env bash
# tree-r4.sh: round 4's merged tree rebuilt from round 4's resolved files as committed in the main checkout (HEAD,
# read with git show), in a throwaway index in the session scratchpad; then its difference from the replayed tree.
# Appends to readings/critic-r5/tree-check.log.
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui
H=$MAIN/docs/tranches/BL/design/dock-hover
D=$H/trees/critic-r5
[ "$(git -C "$D" rev-parse --show-toplevel)" = "$D" ] || { echo "not the clone's top: $D" >&2; exit 2; }
OURS=d515ec44b96cab8ef59556fd3d5ffbd3148f6e67
RESOLVED="src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts src/components/dock/README.md tests/components/custom/dock/GlassDock.persistent-hover.test.ts"
ORCH="package.json package-lock.json CHANGELOG.md .bundle-ratchet"
IDX=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r5-tree-r4.index
trap 'rm -f "$IDX"' EXIT
{
    echo "# $(date '+%Y-%m-%d %H:%M:%S') tree-r4.sh (round 4's files from the main checkout's HEAD $(git -C "$MAIN" rev-parse --short HEAD))"
    mt="$(git -C "$D" merge-tree --write-tree --name-only "$OURS" 7d760cd54 | head -1 || true)"
    rm -f "$IDX"
    GIT_INDEX_FILE="$IDX" git -C "$D" read-tree "$mt"
    for p in $RESOLVED; do
        b="$(git -C "$MAIN" show "HEAD:docs/tranches/BL/design/dock-hover/merge/$p" | git -C "$D" hash-object -w --stdin)"
        GIT_INDEX_FILE="$IDX" git -C "$D" update-index --add --cacheinfo "100644,$b,$p"
    done
    for p in $ORCH; do
        GIT_INDEX_FILE="$IDX" git -C "$D" update-index --cacheinfo "100644,$(git -C "$D" rev-parse "$OURS:$p"),$p"
    done
    t="$(GIT_INDEX_FILE="$IDX" git -C "$D" write-tree)"
    echo "round 4's files, 7d760cd54: $t"
    echo "against the replayed tree:"
    git -C "$D" diff --stat "$t" "$(git -C "$D" write-tree)"
} >> "$H/readings/critic-r5/tree-check.log" 2>&1
tail -8 "$H/readings/critic-r5/tree-check.log"
