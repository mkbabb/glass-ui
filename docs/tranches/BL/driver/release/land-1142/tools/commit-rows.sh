#!/usr/bin/env bash
# The five commits, each by explicit path.
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1142; D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"; test "$(git -C "$W" branch --show-current)" = release/11.4.2
test "$(git -C "$W" rev-parse --short=9 HEAD)" = 9898ed065; test -z "$(git -C "$W" diff --cached --name-only)"
c() { local m=$1; shift; git -C "$W" add -- "$@"; git -C "$W" commit -q -F "$D/texts/msg-$m.txt" -- "$@"; git -C "$W" log --oneline -1; }
T=tests/components
c 1 src/components/slider/styles.css $T/a11y/coarse-target.test.ts $T/presentations/harness.ts $T/ui/slider/mouse-target.browser.test.ts $T/ui/slider/mouse-target.fixture.ts
c 2 src/components/select/SelectTrigger.vue src/styles/glass/control-surfaces.css $T/select/enlarged-text.browser.test.ts $T/select/enlarged-text.fixture.ts
c 3 src/composables/motion/README.md tests/composables/motion/latch-pointer.test.ts
c 4 src/components/data-table/DataTable.vue src/components/data-table/composables/revealRow.ts $T/ui/data-table/key-row.browser.test.ts $T/ui/data-table/key-row.fixture.ts
c 5 CHANGELOG.md package.json package-lock.json
git -C "$W" status --short
