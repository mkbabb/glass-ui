#!/usr/bin/env bash
# critic-r2.sh <chromium|webkit> <tag>:<file>[*N][,<file>...] ...: the round-2 critic's browser
# reads in trees/c1 (the round-1 critic's tree; tag head1122r2 is the release head less docs/,
# row-r2t, hold-r2t and v1121-r2t that head's tests over the row's, commit 2's and 11.2.1's src).
# Each tag is checked out in that tree only (git -C its checked path); the round-2 critic tests
# are copied in untracked; a file runs N times (default 1), each log in readings/critic2/
# <engine>-<tag>-<name>[-<i>].log. Run inside one guarded call (WebKit under guarded
# --exclusive webkit).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
C=$L/trees/c1
OUT=$L/readings/critic2
E="$1"; shift
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
mkdir -p "$OUT"
# One batch in the tree at a time: a batch that finds another holding the tree waits for it.
K=$L/trees/c1.critic2.lock
until mkdir "$K" 2>/dev/null; do sleep 5; done
trap 'rmdir "$K"' EXIT
echo "$(date '+%H:%M:%S') $E batch has the tree"
D=$C/tests/components/custom/dock
for spec in "$@"; do
  TAG=${spec%%:*}
  FILES=${spec#*:}
  [ -z "$(git -C "$C" status --porcelain --untracked-files=no)" ]
  git -C "$C" checkout -q --detach "$TAG"
  cp "$L/tools/critic-r2/critic-r2-bare.browser.test.ts" "$L/tools/critic-r2/critic-r2-mounted.browser.test.ts" "$D/"
  [ -f "$D/critic.fixture.ts" ] || cp "$L/tools/critic-r1/critic.fixture.ts" "$D/"
  IFS=, read -r -a LIST <<< "$FILES"
  for item in "${LIST[@]}"; do
    f=${item%%\**}; n=1; [[ "$item" == *\** ]] && n=${item#*\*}
    name=$(basename "$f" .browser.test.ts)
    for i in $(seq 1 "$n"); do
      sfx=""; [ "$n" -gt 1 ] && sfx="-$i"
      log="$OUT/$E-$TAG-$name$sfx.log"
      (cd "$C" && GLASS_BROWSER="$E" CRITIC_OUT="$OUT" CRITIC_TAG="$TAG$sfx" \
        node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 "$f" > "$log" 2>&1) || true
      echo "$(date '+%H:%M:%S') $E $TAG $name$sfx: $(grep -E '^ +Tests ' "$log" | tr -s ' ')"
    done
  done
done
git -C "$C" checkout -q --detach head1122r2
