#!/usr/bin/env bash
# tree-both.sh <clone> <rev>...: for each release/11.1.2 head <rev>, `git merge-tree --write-tree` of release/11.2.0
# (d515ec44b) with it, in <clone>; then the four resolved files (merge/, beside resolve.sh) and release/11.2.0's four
# orchestrator files put into a throwaway index (GIT_INDEX_FILE in the session scratchpad, removed after), and that
# index's tree printed. The clone's own index, files and refs are not touched; its object store gains the blobs.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
D="${1:?usage: tree-both.sh <clone> <rev>...}"; shift
[ "$(git -C "$D" rev-parse --show-toplevel)" = "$D" ] || { echo "not the clone's top: $D" >&2; exit 2; }
OURS=d515ec44b96cab8ef59556fd3d5ffbd3148f6e67
RESOLVED="src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts src/components/dock/README.md tests/components/custom/dock/GlassDock.persistent-hover.test.ts"
ORCH="package.json package-lock.json CHANGELOG.md .bundle-ratchet"
IDX=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/r5-tree-both.index
trap 'rm -f "$IDX"' EXIT
for rev in "$@"; do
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
    echo "$rev: merge-tree $mt; conflicted: $conflicted"
    echo "$rev: resolved $t; against d515ec44b: $(git -C "$D" diff --shortstat "$OURS" "$t")"
done
