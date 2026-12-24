#!/usr/bin/env bash
# lane.sh: the library build, the package's own check, the fixture and the whole unit suite, on base and cure.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; cd "$S" || exit 1
for b in ${1:-base cure}; do
  $G --timeout 30 -- tools/lib.sh $b $b || exit 1
  $G --timeout 20 -- bash -c "cd '$S/trees/t' && node scripts/verify-export-types.mjs" > readings/package-$b.txt 2>&1; echo "verify:package $b exit $?"; tail -3 readings/package-$b.txt
  $G --timeout 15 -- tools/fixture.sh $b
  $G --timeout 40 -- tools/unit.sh $b $b
done
