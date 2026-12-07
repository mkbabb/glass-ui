#!/usr/bin/env bash
# fold-fixes.sh: commits round 2's fixes to rows 01, 04 and 10 as amend!/fixup! commits
# on r2 in trees/d1 and folds them into their rows (rebase --autosquash, not interactive).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
sub() { gt log -1 --format=%s "$(gt log --format=%H --grep="$1" -1 stack2..r2)"; }
S01=$(sub "capsule dock's own plate"); S04=$(sub "a key after a press"); S10=$(sub "a finger resting")
gt add src/components/dock/styles/capsule.css
gt commit -q -m "amend! $S01" -m "fix(dock): a capsule dock's plates keep the dock's own corner in every posture, whatever the host sets on .glass-dock"
gt add src/components/dock/GlassDock.vue src/components/dock/styles/layers.css tests/components/custom/dock/g-dock-lattice.test.ts tests/components/custom/dock/GlassDock.press-focus.test.ts
gt commit -q -m "amend! $S04" -m "fix(dock): a press between a dock's seats keeps focus where it was"
gt add tests/components/custom/dock/GlassDock.finger-rest.test.ts
gt commit -q -m "fixup! $S10"
GIT_SEQUENCE_EDITOR=true gt rebase -q --autosquash stack2
gt log --oneline stack2..r2
gt status --short
