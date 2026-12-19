#!/usr/bin/env bash
# b13-trees.sh: the two trees BM-13's fit bundle reads beside the landing's tree, made again
# for round 2 (round 1 deleted them): trees/b13/base, an archive of release/11.4.0's base
# (6d061ebb1, v11.3.1) without docs/, and trees/b13/r1, the same with BM-13's round-1 patch
# applied to its src/ and demo/ files (proof/round-1.patch; its manifests and vite.library.ts
# are left out, which the fit does not read). Then builds the fit bundle (trees/b13/out) from
# the tree on `land`. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
G=/Users/mkbabb/Programming/glass-ui
T=$L/trees/t; B=$L/trees/b13/base; R=$L/trees/b13/r1
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
test "$(git -C "$G" rev-parse 'v11.3.1^{commit}')" = "$(git -C "$G" rev-parse 6d061ebb1)"
for d in "$B" "$R"; do
  [ -e "$d" ] && { echo "exists: $d"; exit 2; }
  mkdir -p "$d"
  git -C "$G" archive 6d061ebb1 -- src demo | tar -x -C "$d"
done
# The trees sit inside glass-ui's checkout, where git apply would read paths from the
# checkout's root and skip every one outside the folder it runs in. The ceiling keeps git from
# finding that repository, so the patch applies to the folder.
cd "$R" && GIT_CEILING_DIRECTORIES="$L/trees/b13" git apply --include='src/*' --include='demo/*' /Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13/proof/round-1.patch
diff -rq "$B" "$R" || true
cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/tools/bm13/vite.fit.config.mjs"
ls -la "$L/trees/b13/out"
