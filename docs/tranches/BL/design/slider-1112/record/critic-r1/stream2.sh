#!/usr/bin/env bash
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
tree=$D/trees/crit-12
O=$D/record/critic-r1
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || exit 1
git -C "$tree" checkout -q -B stream-wait cure
f=$tree/tests/components/slider.stream.test.ts
# a 3 ms wait after each mount, before the first pointer event
perl -0pi -e 's/(function press\(wrapper: ReturnType<typeof mountSlider>\): void \{)/async function settle(): Promise<void> { await new Promise((r) => setTimeout(r, 3)); }\n$1/; s/(const wrapper = mountSlider\(([^)]*)\);\n)(\s+press\(wrapper\);)/$1        await settle();\n$3/g' "$f"
grep -c "await settle()" "$f"
for i in 1 2 3 4 5 6; do ( cd "$tree" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts > "$O/stream-wait-$i.txt" 2>&1 || true ); echo "cure + 3 ms wait, run $i: $(grep -E '^ +Tests ' "$O/stream-wait-$i.txt")"; done
git -C "$tree" checkout -q -- tests/components/slider.stream.test.ts
git -C "$tree" checkout -q cure
git -C "$tree" branch -q -D stream-wait
