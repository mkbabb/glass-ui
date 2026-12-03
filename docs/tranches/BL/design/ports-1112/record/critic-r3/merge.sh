#!/usr/bin/env bash
# merge.sh: in a bare-ish shared clone (trees/critic-r3-merge, no working tree), the
# 11.1.x order is committed on release/11.1.2 through the index alone, then merged into
# release/11.2.0 with git merge-tree; prints the conflicted paths.
source "$(dirname "$0")/lib.sh"
M="$TREES/critic-r3-merge"
[ -e "$M" ] || git clone -q --shared --no-checkout "$REL" "$M"
[ "$(git -C "$M" rev-parse --show-toplevel)" = "$M" ] || { echo "not own root"; exit 9; }
g() { git -C "$M" -c user.email=critic@local -c user.name=critic "$@"; }
g read-tree origin/release/11.1.2
for f in 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer; do
    g apply --cached "$PD/$f.patch"
done
T=$(g write-tree); C=$(echo "11.1.x rows" | g commit-tree "$T" -p origin/release/11.1.2)
echo "rows commit $C over $(g rev-parse --short origin/release/11.1.2)"
set +e
g merge-tree --write-tree --name-only origin/release/11.2.0 "$C" > "$CR/merge-tree.txt"; code=$?
set -e
echo "merge-tree exit $code"; sed -n '2,40p' "$CR/merge-tree.txt"
