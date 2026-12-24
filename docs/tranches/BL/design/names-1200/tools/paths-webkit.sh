#!/usr/bin/env bash
# paths-webkit.sh: the WebKit half of paths.sh, queued on the machine's WebKit lock.
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; cd "$S" || exit 1; L=readings/.paths-webkit.log; : > $L
for g in '^(names|press|capsule|slider|marks|metric|reveal|warp|easing|detached|atlas-tests|active|reduce|config|demo-config|demo-skip)' '^ring/' '^demo-ring'; do while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done
  ~/.claude/guard/guarded --exclusive webkit --timeout 15 -- node tools/witness.mjs --build cure-paths --eng webkit --only "$g" >> $L 2>&1; echo "exit $? webkit $g" >> $L; done; echo WDONE >> $L
