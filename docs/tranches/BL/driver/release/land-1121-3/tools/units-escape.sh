#!/bin/bash
# units-escape.sh: the Escape row's unit file in three states of the scratch tree's source:
# the row with the landing's fixes (the working tree), the row as its lane cut it
# (land3-escrow's hook and TooltipContent), and 63f2dc716 (land2r3, no hook on any layer).
# guarded --light; logs in readings/units/.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3
G=/Users/mkbabb/.claude/guard/guarded
test -d "$S/.git"
mkdir -p "$R/readings/units"
cd "$S"
T=tests/components/_shared/layer-escape.test.ts
run() { $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $T > "$R/readings/units/escape-$1.log" 2>&1 || true; }
FIX="src/components/_shared/overlay/escape.ts src/components/tooltip/TooltipContent.vue"
ROW="src/components/_shared/overlay/index.ts src/components/command/CommandList.vue src/components/menu/DropdownMenuContent.vue src/components/menu/DropdownMenuSubContent.vue src/components/popover/PopoverContent.vue src/components/select/SelectContent.vue src/components/tooltip/TooltipContent.vue"
cp src/components/_shared/overlay/escape.ts /private/tmp/claude-504/s/988127592248/scratchpad/escape.ts.fixed
cp src/components/tooltip/TooltipContent.vue /private/tmp/claude-504/s/988127592248/scratchpad/TooltipContent.vue.fixed
run fixed
git -C "$S" checkout land3-escrow -- $FIX
run ascut
git -C "$S" checkout land2r3 -- $ROW
run base
git -C "$S" checkout land3-escrow -- $ROW
cp /private/tmp/claude-504/s/988127592248/scratchpad/escape.ts.fixed src/components/_shared/overlay/escape.ts
cp /private/tmp/claude-504/s/988127592248/scratchpad/TooltipContent.vue.fixed src/components/tooltip/TooltipContent.vue
git -C "$S" status --short -- src tests
