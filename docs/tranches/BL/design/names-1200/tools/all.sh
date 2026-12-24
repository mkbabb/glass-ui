#!/usr/bin/env bash
# all.sh: both builds, then the witness on each in both engines, WebKit in short runs under the machine's one WebKit lock.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; L=$S/readings/.all.log; cd "$S" || exit 1; : > "$L"
[ "${SKIP_BUILD:-}" ] || $G --timeout 30 -- tools/build.sh base base cure cure >> "$L" 2>&1 || { echo "BUILD FAILED" >> "$L"; exit 1; }
for b in base cure; do for o in '^(names|press|capsule|slider|marks|metric|reveal|warp|easing)' '^(config|demo-config|demo-skip)' '^ring/' '^demo-ring'; do
  $G --exclusive webkit --timeout 15 -- node tools/witness.mjs --build $b --eng webkit --only "$o" >> "$L" 2>&1; echo "exit $? webkit $b $o" >> "$L"; done; done
for b in base cure; do $G --timeout 30 -- node tools/witness.mjs --build $b --eng chromium >> "$L" 2>&1; echo "exit $? chromium $b" >> "$L"; done
echo ALLDONE >> "$L"
