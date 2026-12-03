#!/usr/bin/env bash
# One-off: fold the loud-register count into row 152's commit in the lane tree.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/record/wip-150.patch
TEST=tests/styles/no-overshoot-past-panel.test.ts
count() {
    python3 - "$T/$TEST" "$1" "$2" "$3" "$4" <<'PY'
import sys
p, a, b, ca, cb = sys.argv[1:]
s = open(p).read()
old = f"        // {ca}\n        expect(loud.length).toBeGreaterThanOrEqual({a});"
new = f"        // {cb}\n        expect(loud.length).toBeGreaterThanOrEqual({b});"
assert s.count(old) == 1, old
open(p, "w").write(s.replace(old, new))
PY
}
git -C "$T" diff > "$P"
c149=$(git -C "$T" rev-parse HEAD~2) c152=$(git -C "$T" rev-parse HEAD~1) c148=$(git -C "$T" rev-parse HEAD)
git -C "$T" reset -q --hard "$c149"
git -C "$T" cherry-pick -n "$c152"
count 4 3 "the chip's pop, the cast's travel and spread, and the slider's release" "the cast's travel and spread, and the slider's release"
git -C "$T" add -A src tests
git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "152: the slider floor on its short axis; a selected Chip keeps its size"
git -C "$T" cherry-pick "$c148" > /dev/null
git -C "$T" apply --exclude="$TEST" "$P"
count 3 2 "the cast's travel and spread, and the slider's release" "the cast's travel and spread"
git -C "$T" show --stat HEAD~1 | tail -7
git -C "$T" diff --stat
