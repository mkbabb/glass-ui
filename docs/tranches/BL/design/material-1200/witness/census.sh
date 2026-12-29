#!/bin/bash
# both censuses, by the token's bare name
cd "$(dirname "$0")" || exit 1
python3 census.py ../readings/census-removed.tsv glass-veil-ink glass-veil-base glass-veil-step input-on-glass control-surface-blur glass-focus-veil-blur glass-backdrop liquid-fill-blur glass-well-tone glass-shadow-resting shadow-card glass-grasp-rest-filter glass-grasp-carrier aurora-ceiling-a11y lightningcss-none shadow-modal
python3 census.py ../readings/census-blur.tsv glass-blur-wash glass-blur-quiet glass-blur-resting glass-blur-floating glass-blur-overlay glass-saturate blur-glass- glass-well glass-bound glass-veil-tier glass-veil-resting glass-veil-quiet glass-veil-wash glass-veil-floating glass-veil-overlay glass-veil-dock glass-veil-dialog glass-veil-sheet glass-focus-veil route-world-blur glass-blur- glass-veil-
python3 census.py ../readings/census-ink.tsv on-glass-muted on-glass-muted-strong ink-perimeter ink-edge ink-seam menu-row-bg control-surface-bg-hover control-checked-bg glass-level glass-deep shadow-modal aurora-ceiling-a11y
