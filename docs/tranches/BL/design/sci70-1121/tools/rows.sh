#!/usr/bin/env bash
# rows.sh: the lane's four rows as commits on trees/t branch `rows`, from `base`, each
# taking its files from the `cure` branch; then the row patches and cure.patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121
T="$L/trees/t"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
g() { git -C "$T" "$@"; }
g checkout -q -B rows base
row() {
  local msg="$1"; shift
  g checkout cure -- "$@"
  g commit -q -m "$msg"
}
row "R70-2: a static dock's nested surfaces compose at its level

tokens/glass.css composes the plate colours, the control rest fill and the five
blurs at :root, where the level is 1, so a static dock's level 0 never reached
them: a segmented track or a Select trigger painted its rung's ink over the
plate, a second veil, and the trigger sampled a backdrop. The dock composes them
again from the same recipes. The hover fill and the two rims stay at the root's
level. The plate's comment is corrected." \
  src/components/dock/styles/adaptive-legibility.css \
  tests/styles/dock-static-edge.test.ts \
  tests/styles/dock-static-nested.browser.test.ts
row "R70-6: every Slider thumb is a 44 px target under a coarse pointer

A single thumb had no target beyond its 20 px disc, and a range's ends reached
outward only, so at either end of the travel each was 20 px wide. Every thumb's
::after is now the touch floor wide and as tall as the box, inside the box, and
paints nothing. Where two ends sit close their targets share ground; a touch or
pen press there goes to the nearer end." \
  src/components/slider/styles.css \
  src/components/slider/Slider.vue \
  tests/components/slider.touch-target.browser.test.ts \
  tests/components/a11y/coarse-target.test.ts
row "R70-6: one Escape closes one glass layer and marks the key

reka closes its top layer from a window listener it adds as the layer opens and
never marks the key, so a page's own window listener added earlier ran first,
found the key unmarked and closed its panel too. A Select, Popover, menu,
submenu or Command list now takes its Escape on document, after the elements on
the key's way and before any window listener, asks its escapeKeyDown listeners,
marks the key and closes through its root." \
  src/components/_shared/overlay/escape.ts \
  src/components/_shared/overlay/index.ts \
  src/components/select/SelectContent.vue \
  src/components/popover/PopoverContent.vue \
  src/components/menu/DropdownMenuContent.vue \
  src/components/menu/DropdownMenuSubContent.vue \
  src/components/command/CommandList.vue \
  tests/components/_shared/layer-escape.test.ts
row "R70-1: pin the segmented tab's 14 px floor at 390 px

Under a mouse, under a finger, and under a finger behind a critical-CSS slice
that carries the coarse block alone." \
  tests/components/segmented-tabs.caption-floor.browser.test.ts
if [ -n "$(g diff rows cure --stat)" ]; then echo "rows and cure differ"; exit 1; fi
mkdir -p "$L/rows"
rm -f "$L"/rows/*.patch
g format-patch -q -o "$L/rows" base..rows
g format-patch -q --stdout base..rows > "$L/cure.patch"
g checkout -q cure
g log --oneline base..rows
ls "$L/rows"
shasum -a 256 "$L/cure.patch" "$L"/rows/*.patch
