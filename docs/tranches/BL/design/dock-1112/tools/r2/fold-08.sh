#!/usr/bin/env bash
# fold-08.sh: folds round 2's row 08 fixes (deepActive; a press dock reads the blur after
# a mouse press) into its row on r2 in trees/d1.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
S=$(gt log -1 --format=%s "$(gt log --format=%H --grep='a tap into a frame' -1 stack2..r2)")
gt add src/components/dock/composables/useDockState.ts tests/components/custom/dock/GlassDock.frame-tap.test.ts
gt commit -q -m "fixup! $S"
GIT_SEQUENCE_EDITOR=true gt rebase -q --autosquash stack2
gt log --oneline stack2..r2 | cat
gt status --short
