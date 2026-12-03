#!/usr/bin/env bash
# resolve.sh <tree>: the resolution of merging release/11.1.2 (11.1.4) into release/11.2.0 (11.2.0-rc.3).
#
# <tree> is the absolute path of a glass-ui tree on release/11.2.0 in which `git merge --no-commit release/11.1.2`
# has just run. The script checks that the path exists and is such a tree, checks that both sides of each resolved
# file are the ones this resolution was written against (it stops if either side has moved), copies the resolved
# files in from beside this script, takes release/11.2.0's side (HEAD) of package.json, package-lock.json,
# CHANGELOG.md and .bundle-ratchet, and git adds them. It never commits, and it refuses the main checkout.
# It prints what is left unmerged (nothing, when it succeeds) and the index's tree hash beside MERGE.md's. With every
# check passed, the two differ only when a branch has moved since MERGE.md in a file whose blob is not checked here
# (the four orchestrator files among them).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${1:?usage: resolve.sh <absolute path of the tree>}"
case "$TREE" in /*) ;; *) echo "not an absolute path: $TREE" >&2; exit 2 ;; esac
[ -d "$TREE" ] || { echo "no such directory: $TREE" >&2; exit 2; }
TREE="$(cd "$TREE" && pwd -P)"
[ "$TREE" != "/Users/mkbabb/Programming/glass-ui" ] || { echo "refused: the main checkout" >&2; exit 2; }
[ "$(git -C "$TREE" rev-parse --show-toplevel)" = "$TREE" ] || { echo "not the top of a git tree: $TREE" >&2; exit 2; }
git -C "$TREE" rev-parse -q --verify MERGE_HEAD > /dev/null || { echo "no merge in progress in $TREE" >&2; exit 2; }

# path, its blob on release/11.2.0 (HEAD), its blob on release/11.1.2 (MERGE_HEAD); "-" for none.
RESOLVED="
src/components/dock/composables/useDockState.ts ba4863424c3d8655a242c09e942079ca73f313a6 4c235157b6a16e10051cb9f719c3596b14e30f0b
src/components/dock/composables/useDockShellProps.ts f4acb9f016bebbcead3483b5ef5d4dfd69a82878 b8d1b9978ab924294c01a4a25485da6b48160bad
src/components/dock/README.md 00ff61b0ecf2730d6e2d42a1d39c92e2ad0cbb42 db17f12c94badc286be61c2e7305dffec7c037cc
tests/components/custom/dock/GlassDock.persistent-hover.test.ts - cb5dc66f55b6bda1219f663435e9756d2145f9d1
"
OURS_FILES="package.json package-lock.json CHANGELOG.md .bundle-ratchet"
# The merged trees MERGE.md gives (round 5), on release/11.2.0 at d515ec44b, by release/11.1.2's head (MERGE_HEAD):
# with the overlay's leave fix (7d760cd54, release/11.1.2's head since 01:55 on 2026-12-03), and before it
# (f47c6a164, dc0b47007).
want() {
    case "$1" in
        7d760cd54*) echo 8d0b0c16b2cf2dc03487ced2f5aaa632b13c809a ;;
        f47c6a164* | dc0b47007*) echo c1984c0964c19bdcd71a2f37861dca8e6c1c8784 ;;
        *) echo "none for this head" ;;
    esac
}

blob() { git -C "$TREE" rev-parse -q --verify "$1:$2" 2> /dev/null || echo -; }
paths=()
while read -r path ours theirs; do
    [ -n "$path" ] || continue
    if [ "$(blob HEAD "$path")" != "$ours" ] || [ "$(blob MERGE_HEAD "$path")" != "$theirs" ]; then
        echo "stopped: $path is not the file this resolution was written against on one side" >&2
        echo "  HEAD $(blob HEAD "$path") (expected $ours), MERGE_HEAD $(blob MERGE_HEAD "$path") (expected $theirs)" >&2
        exit 3
    fi
    [ -f "$HERE/$path" ] || { echo "missing beside this script: $path" >&2; exit 3; }
    paths+=("$path")
done <<< "$RESOLVED"

for path in "${paths[@]}"; do
    mkdir -p "$TREE/$(dirname "$path")"
    cp "$HERE/$path" "$TREE/$path"
done
# shellcheck disable=SC2086
git -C "$TREE" checkout HEAD -- $OURS_FILES
# shellcheck disable=SC2086
git -C "$TREE" add -- "${paths[@]}" $OURS_FILES

left="$(git -C "$TREE" diff --name-only --diff-filter=U)"
if [ -n "$left" ]; then
    echo "still unmerged:" >&2
    echo "$left" >&2
    exit 4
fi
echo "resolved; nothing left unmerged. Staged against HEAD:"
git -C "$TREE" diff --cached --stat HEAD
got="$(git -C "$TREE" write-tree)"
head="$(git -C "$TREE" rev-parse HEAD) $(git -C "$TREE" rev-parse MERGE_HEAD)"
WANT="$(want "$(git -C "$TREE" rev-parse MERGE_HEAD)")"
if [ "$got" = "$WANT" ]; then echo "tree $got (MERGE.md's for $head)"; else echo "tree $got (MERGE.md gives $WANT for $head)"; fi
