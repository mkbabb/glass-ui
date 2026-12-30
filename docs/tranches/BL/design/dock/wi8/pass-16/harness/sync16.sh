#!/usr/bin/env bash
# sync16.sh: trees/t16 takes the worktree's dock source and its tests; prev/ (made by round 2) holds round 1's source, b57fca741, and
# base/ ff630cb33's, both under the worktree's tests of today.
set -euo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; D=tests/components/custom/dock
rsync -a --delete "$W/src/components/dock/" "$T/src/components/dock/"
if [ ! -d "$T/prev" ]; then rsync -a "$T/base/" "$T/prev/"; rm -rf "$T/prev/src/components/dock"; git -C "$W" archive b57fca741 -- src/components/dock | tar x -C "$T/prev"; fi
for x in "$T" "$T/base" "$T/prev"; do cp "$W/$D"/dock-place.* "$x/$D/"; done
