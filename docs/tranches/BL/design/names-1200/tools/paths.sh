#!/usr/bin/env bash
# paths.sh: the whole gate again on paths-1200 with this cure over it. Each run waits for the disk flag, then is tried once.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; cd "$S" || exit 1; L=readings/.paths.log; : > $L
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; }
clear; $G --timeout 30 -- tools/build.sh onpaths cure-paths >> $L 2>&1; echo "exit $? demo build" >> $L
for r in onpaths basepaths; do l=$([ $r = onpaths ] && echo cure-paths || echo base-paths)
  clear; $G --timeout 30 -- tools/lib.sh $r $l >> $L 2>&1; echo "exit $? lib $l" >> $L
  $G --timeout 20 -- bash -c "cd '$S/trees/t' && node scripts/verify-export-types.mjs" > readings/package-$l.txt 2>&1; echo "exit $? verify:package $l" >> $L
  [ $r = onpaths ] && { $G --timeout 15 -- tools/fixture.sh $l >> $L 2>&1; }
  clear; $G --timeout 40 -- tools/unit.sh $r $l >> $L 2>&1; echo "exit $? unit $l" >> $L; done
git -C trees/t checkout -q cure
clear; $G --timeout 30 -- node tools/witness.mjs --build cure-paths --eng chromium >> $L 2>&1; echo "exit $? chromium" >> $L
echo CDONE >> $L
