#!/usr/bin/env bash
# stack-1114.sh: this round's patches over release/11.2.0 with release/11.1.2 (11.1.4) merged
# in: `git merge-tree --write-tree` in trees/r5-merge.git (a bare clone sharing the release
# checkout's objects), its useDockState.ts conflict and three more files taken from the hover
# lane's resolved merge (dock-hover/merge/), then each patch in a scratch index.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
D="$(cd "$LANE/.." && pwd)"
M="$LANE/trees/r5-merge.git"
[ "$(git -C "$M" rev-parse --is-bare-repository)" = true ] || { echo "no clone: $M"; exit 1; }
echo "release/11.2.0 $(git -C "$M" rev-parse --short release/11.2.0), release/11.1.2 $(git -C "$M" rev-parse --short release/11.1.2)"
TREE="$(git -C "$M" merge-tree --write-tree --name-only release/11.2.0 release/11.1.2 | head -1)"
echo "merge-tree: $TREE; conflicts: $(git -C "$M" merge-tree --write-tree --name-only release/11.2.0 release/11.1.2 | sed -n '2,/^$/p' | tr '\n' ' ')"
IDX="$(mktemp -d)/index"
g() { GIT_INDEX_FILE="$IDX" git -C "$M" "$@"; }
fresh() {
    g read-tree "$TREE"
    local f
    for f in src/components/dock/README.md src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts tests/components/custom/dock/GlassDock.persistent-hover.test.ts; do
        g update-index --add --cacheinfo "100644,$(git -C "$M" hash-object -w "$D/dock-hover/merge/$f"),$f"
    done
}
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
for p in rows/GM-5.patch rows/GM-12.patch rows/GM-4b.patch rows/GM-8.patch rows/GM-8.over-leave.patch cure.patch; do
    fresh; if r=$(try "$LANE/$p"); then echo "  $p: applies"; else echo "  $p: FAILS: $r"; fi
done
fresh; s=""; for p in rows/GM-5.patch rows/GM-12.patch rows/GM-4b.patch rows/GM-8.over-leave.patch; do try "$LANE/$p" >/dev/null || s="$s $p"; done
echo "  GM-5, GM-12, GM-4b, GM-8.over-leave in turn: ${s:-all apply}"
fresh; if r=$(try "$D/dock-hover/press-idle.patch"); then echo "  press-idle.patch over the merge: applies"; else echo "  press-idle.patch: FAILS: $r"; fi
rm -rf "$(dirname "$IDX")"
