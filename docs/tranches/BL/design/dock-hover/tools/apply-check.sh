#!/usr/bin/env bash
# apply-check.sh: git apply --check of cure.patch on release/11.1.2 and release/11.2.0, each read from its
# checkout with git archive (never checked out, built or changed there) into trees/apply-<branch>, the patched paths
# only, and removed once read.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
PATCH="$HERE/cure.patch"
echo "cure.patch sha256 $(shasum -a 256 "$PATCH" | cut -d' ' -f1)"
for pair in "release/11.1.2:$HOME/Programming/.glass-release-1112" "release/11.2.0:$HOME/Programming/.glass-release-1120"; do
    branch="${pair%%:*}"; repo="${pair#*:}"
    dir="$HERE/trees/apply-${branch#release/}"
    [ ! -e "$dir" ] || { echo "exists, not replaced: $dir" >&2; exit 2; }
    mkdir -p "$dir"
    echo "== $branch at $(git -C "$repo" rev-parse --short=9 "$branch") ($(git -C "$repo" log -1 --format=%s "$branch" | cut -c1-70))"
    git -C "$repo" archive "$branch" -- src/components/dock tests/components/custom/dock tests-visual/release-10-1-3.spec.ts | tar -x -C "$dir"
    # Its own git root, or git apply reads the folder as part of the repo around it and skips every file.
    git -C "$dir" init -q
    (cd "$dir" && git apply --check --verbose "$PATCH") && echo "git apply --check: OK"
    rm -rf "$dir"
done
echo "== the patched paths, release/11.1.2 against release/11.2.0"
git -C "$HOME/Programming/.glass-release-1120" diff --stat release/11.1.2 release/11.2.0 -- src/components/dock tests/components/custom/dock tests-visual/release-10-1-3.spec.ts
echo "(an empty stat: the same on both branches)"
