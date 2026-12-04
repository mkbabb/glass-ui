#!/usr/bin/env bash
# red.sh: round 3's new unit cells on round 2's source (branch r2mb), through a shim that
# hands the slide to round 2's options; and row 203's test on this MB-08 alone (mb3). Each
# test file goes in untracked and is removed; the tree ends on mb3, clean.
#   guarded --timeout 15 -- bash r3/red.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
R="$R3/readings"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
F="$T/tests/components/sheet/sheet-travel-r3red.test.ts"
G="$T/tests/components/sheet/sheet-refused-r3red.test.ts"
trap 'rm -f "$F" "$G"; t "$T" checkout -q mb3' EXIT
t "$T" show mb3:tests/components/sheet/sheet-travel.test.ts | python3 -I -c '
import sys
s = sys.stdin.read()
a = "import { useSheetSlide } from \"@glass/components/sheet/detents/use\";"
assert a in s
s = s.replace(a, "import { useSheetDetents } from \"@glass/components/sheet/detents/use\";\n// Round 2 takes the slide in its options.\nconst useSheetSlide = (o: object, sl: object) => useSheetDetents({ ...o, ...sl } as never);", 1)
sys.stdout.write(s)' > "$F.tmp"
t "$T" checkout -q r2mb
mv "$F.tmp" "$F"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-travel-r3red.test.ts ) > "$R/red-r3cells-on-r2mb.log" 2>&1 || true
rm -f "$F"
echo "r3 cells on r2mb: $(grep -E '^ +(Tests|Test Files) ' "$R/red-r3cells-on-r2mb.log" | tr -s ' ' | tr '\n' ';')"
grep -E "✓|×" "$R/red-r3cells-on-r2mb.log" | head -30
t "$T" checkout -q mb3
t "$T" show mb3o:tests/components/sheet/sheet-refused.test.ts > "$G"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-refused-r3red.test.ts ) > "$R/red-r203test-on-mb3.log" 2>&1 || true
echo "row 203 test on mb3 alone: $(grep -E '^ +(Tests|Test Files) ' "$R/red-r203test-on-mb3.log" | tr -s ' ' | tr '\n' ';')"
grep -E "AssertionError|expected" "$R/red-r203test-on-mb3.log" | head -4
