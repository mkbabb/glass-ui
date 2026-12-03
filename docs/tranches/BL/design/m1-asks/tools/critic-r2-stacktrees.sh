#!/usr/bin/env bash
# critic-r2-stacktrees.sh: two stack trees from the critic's base tree (an archive of
# release/11.1.2 at 697e7b750 without docs/, node_modules linked), each its own git root:
#   critic-r2-stack  the base, dock-frames' variant for the head (cure-release-11.1.2.patch),
#                    M-13, M-14
#   critic-r2-m10    the base, M-13, M-14, the M1 ports' M-10.over-M-13.patch
# then the dock and HandMark suites on each (vitest, two workers). Touches no branch.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-asks
B=$M/trees/critic-r2-base
test -d "$B/.git"
mk() {
  local name=$1; shift
  local T=$M/trees/$name
  test ! -e "$T"
  mkdir "$T"
  git -C "$B" archive HEAD | tar -x -C "$T"
  git -C "$T" init -q
  git -C "$T" add -A
  git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "base 697e7b750"
  local p
  for p in "$@"; do
    git -C "$T" apply "$p"
    echo "$name: applied ${p#$BL/} ($(shasum -a 256 "$p" | cut -c1-8))"
  done
}
mk critic-r2-stack "$BL/design/dock-frames/cure-release-11.1.2.patch" "$M/M-13.patch" "$M/M-14.patch"
mk critic-r2-m10 "$M/M-13.patch" "$M/M-14.patch" "$BL/design/m1-ports/M-10.over-M-13.patch"
for name in critic-r2-stack critic-r2-m10; do
  T=$M/trees/$name
  echo "== $name: the dock and HandMark suites"
  (cd "$T" && node node_modules/vitest/vitest.mjs run tests/components/custom/dock tests/components/custom/handmark --maxWorkers=2 2>&1 | grep -E 'Test Files|Tests |FAIL|×' | head -40)
done
