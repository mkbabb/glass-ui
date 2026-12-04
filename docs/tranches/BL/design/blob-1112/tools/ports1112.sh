#!/usr/bin/env bash
# ports1112.sh <tree>: applies the ports lane's 11.1.x order to <tree> (a tree of
# release/11.1.2's head), one commit each. 52a's own file does not apply with git apply,
# so its hunks in this lane's files are taken from its 11.2.0 commit 5239d467e.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
P=$GU/docs/tranches/BL/design/ports-1112/patches
REL=/Users/mkbabb/Programming/.glass-release-1120
T=$1
case "$T" in "$GU/docs/tranches/BL/design/blob-1112/trees"/*) ;; *) echo "refused: $T" >&2; exit 9 ;; esac
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
for f in 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer; do
    if [ "$f" = 52a ]; then
        git -C "$REL" show 5239d467e -- src/composables/glass/webgl/createCanvasLifecycle.ts src/composables/glass/webgl/visibility.ts src/styles/viz-reveal.css | git -C "$T" apply --index
    else
        git -C "$T" apply --index "$P/$f.patch"
    fi
    git -C "$T" -c user.email=seat@local -c user.name=seat commit -q -m "ports $f"
    echo "ports $f applied"
done
