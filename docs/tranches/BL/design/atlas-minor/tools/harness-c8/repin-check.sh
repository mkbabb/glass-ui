#!/usr/bin/env bash
# repin-check.sh (round 7 build seat): does repin-leave's patch apply on the head and over the
# phone? Checked against each tree's commit in a separate index (git apply --cached --check),
# so no tree's files change. The index files go to the directory given as $1.
set -u
T="$(cd "$(dirname "$0")/../../trees" && pwd)"
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/repin-leave
OUT="$1"
for p in "$R"/cure-release-11.1.2.patch "$R"/cure.patch; do echo "$(basename "$p") $(shasum -a 256 "$p" | cut -c1-8)"; done
i=0
for spec in "r7-rows3 c032cbb cure-release-11.1.2.patch" "r7-rows3 c032cbb cure.patch" "r7-pbase HEAD cure-release-11.1.2.patch" "r7-pbase HEAD cure.patch" "r7-sbase HEAD cure.patch"; do
    set -- $spec; i=$((i + 1))
    GIT_INDEX_FILE="$OUT/chk-index-$i" git -C "$T/$1" read-tree "$2"
    out=$(GIT_INDEX_FILE="$OUT/chk-index-$i" git -C "$T/$1" apply --cached --check "$R/$3" 2>&1)
    echo "rc=$? $3 on $1@$2: $(echo "$out" | grep 'patch failed' | sed 's/error: patch failed: //' | tr '\n' ' ')"
done
