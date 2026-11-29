#!/usr/bin/env bash
# build-all.sh: the four builds, one after another in the one tree: v11.1.1, v11.1.1 with
# colormix (WebKit aborts on v11.1.1 without it), the cure with colormix, the cure alone.
# The tree moves only between its own two commits; colormix is applied and reversed.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/repin-ink
T=$R/trees/critic-r2; O=$R/trees/critic-r2-out
CM=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/colormix-crash/cure.patch
mkdir -p "$O"
BASE=$(git -C "$T" rev-list --max-parents=0 HEAD); CURE=$(git -C "$T" rev-parse cure)
git -C "$T" checkout -q "$BASE"
"$HERE/build.sh" "$T" "$O/base"
git -C "$T" apply "$CM"; "$HERE/build.sh" "$T" "$O/base-cm"; git -C "$T" apply -R "$CM"
git -C "$T" checkout -q "$CURE"
git -C "$T" apply "$CM"; "$HERE/build.sh" "$T" "$O/cure-cm"; git -C "$T" apply -R "$CM"
"$HERE/build.sh" "$T" "$O/cure"
git -C "$T" status --short | head -5
git -C "$T" log --oneline -1
