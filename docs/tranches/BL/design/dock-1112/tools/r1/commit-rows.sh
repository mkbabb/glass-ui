#!/usr/bin/env bash
# commit-rows.sh: one commit per row in trees/d1, over the tag `stack`.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
S=src/components/dock
c() { local msg="$1"; shift; git -C "$T" add -- "$@"; git -C "$T" -c user.name=lane -c user.email=lane@local commit -q -m "$msg"; git -C "$T" log -1 --format='%h %s'; }
c "fix(dock): a capsule dock's own plate keeps the rest corner on its leading end, whatever the host sets on .glass-dock" $S/styles/capsule.css
c "fix(dock): a separator's ends are round" $S/styles/layer-group.css
c "fix(dock): a tab seat's icon stands off its word" $S/styles/controls/tab-button.css
c "fix(dock): a key after a press on the run draws no ring around the whole run" $S/styles/layers.css tests/components/custom/dock/g-dock-lattice.test.ts
c "fix(dock): data-reserve passes presses through only on a wrapper that holds a dock" $S/styles/dock.css
c "fix(dock): tab seats, layer tabs and a dock-size theme toggle take the 44 px touch floor on a coarse pointer" $S/styles/density.css $S/styles/controls/touch-floor.css src/components/dark-mode-toggle/dark-mode-toggle.css
c "perf(dock): the dock waits on web fonts only where no ResizeObserver runs" $S/composables/dockMorphMeasure.ts tests/components/custom/dock/GlassDock.fonts-wait.test.ts
c "fix(dock): a tap into a frame on the page folds an open dock" $S/composables/useDockState.ts tests/components/custom/dock/GlassDock.frame-tap.test.ts
git -C "$T" tag -f r1-rows >/dev/null
git -C "$T" status --short
# Rows 09 to 11 were committed after this script's first runs, by hand:
#   09 `git show 3c24e5b4c -- src tests | git apply --index`, committed with its subject;
#   10 useDockState.ts, GlassDock.finger-rest.test.ts and one case of GlassDock.linger.test.ts;
#   11 DockLayerGroup.vue and DockLayerGroup.tab-click.test.ts.
