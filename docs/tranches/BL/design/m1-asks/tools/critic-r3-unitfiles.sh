#!/usr/bin/env bash
# critic-r3-unitfiles.sh: the round-3 critic's unit reads while the guard holds DISK-LOW
# (heavy and browser runs refused): one test file per `guarded --light` call, in
# trees/critic-r3, each on its branch. RED rows check out land's copy of the file onto pre.
# It moves only that tree's own HEAD, through git -C on its checked absolute path.
set -uo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-asks
T=$M/trees/critic-r3
test -d "$T/.git" || exit 2
D=tests/components/custom/dock
H=tests/components/custom/handmark
one() { # branch file [red]
  git -C "$T" checkout -q -f "$1" || return 3
  [ "${3:-}" = red ] && git -C "$T" checkout land -- "$2"
  printf '%-9s %-4s %s: ' "$1" "${3:-}" "$2"
  (cd "$T" && ~/.claude/guard/guarded --light --timeout 5 -- node node_modules/vitest/vitest.mjs run "$2" --maxWorkers=2 2>&1) \
    | grep -E 'Tests  |REFUSED|FAIL .*>' | sed 's/^ *//' | tr '\n' ' '
  echo
}
one pre  $D/GlassDock.intent-move.test.ts red
one pre  $H/g-hm-layer.test.ts red
for f in GlassDock.intent-move GlassDock.hover-intent GlassDock.posture GlassDock.idle-window GlassDock.figure-props GlassDock.persistent-face GlassDock.press-posture; do
  one land $D/$f.test.ts
done
one land $H/g-hm-layer.test.ts
one land64 $D/GlassDock.intent-move.test.ts
one land64 $D/GlassDock.rest-holds.test.ts
one m10-asks $D/GlassDock.intent-move.test.ts
one nom10 $D/GlassDock.intent-move.test.ts
one pre  $D/GlassDock.hover-intent.test.ts
git -C "$T" checkout -q -f base
