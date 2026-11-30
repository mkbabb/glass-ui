#!/usr/bin/env bash
# chain.sh: in trees/r2, branch `chain` off `base` with one commit per in-review row,
# applied from round 1's patches in LANDING's order.
source "$(dirname "$0")/lib.sh"
P="$TREES/r2"; D="$R2/patches"
t "$P" branch -m head base 2>/dev/null || t "$P" branch -m master base 2>/dev/null || true
t "$P" checkout -q -B chain base
for pair in 44:44-select-chevron-own-trigger.over-stack 47:47-indicator-layout-pixels 48:48-disclosure-armed \
    51:51-dock-cap-scroll-timeline 53:53-static-dock-hairline 54:54-pager-never-run-destination \
    57:57-pager-end-dot-whole 60:60-dock-compact-slop 61:61-aurora-fallback-ellipse 62:62-paper-grid-knob \
    45:45-select-command-coarse-floor.over-stack; do
    r=${pair%%:*}; f=${pair#*:}
    t "$P" apply --index "$D/$f.patch"
    t "$P" commit -q -m "r$r"
done
t "$P" log --oneline | head -14
