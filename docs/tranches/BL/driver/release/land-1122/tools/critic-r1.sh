#!/usr/bin/env bash
# critic-r1.sh <chromium|webkit> <tag>:<file>[,<file>...] ...: the round-1 critic's browser reads
# in its own tree trees/c1 (v11.2.1 without docs, the twelve patches applied, tag head1122; tag
# probebase is 11.2.1's src with the head's dock-host test). Each tag is checked out in that tree
# only (git -C its checked path), each file runs alone, its log in readings/critic1/<engine>-<tag>-
# <name>.log and the critic test's JSON beside it. Run inside one guarded call (WebKit under
# guarded --exclusive webkit).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
C=$L/trees/c1
OUT=$L/readings/critic1
E="$1"; shift
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
mkdir -p "$OUT"
for spec in "$@"; do
  TAG=${spec%%:*}
  FILES=${spec#*:}
  [ -z "$(git -C "$C" status --porcelain --untracked-files=no)" ]
  git -C "$C" checkout -q --detach "$TAG"
  IFS=, read -r -a LIST <<< "$FILES"
  for f in "${LIST[@]}"; do
    name=$(basename "$f" .browser.test.ts)
    log="$OUT/$E-$TAG-$name.log"
    echo "$(date '+%H:%M:%S') $E $TAG $name"
    (cd "$C" && GLASS_BROWSER="$E" CRITIC_OUT="$OUT" CRITIC_TAG="$TAG" \
      node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 "$f" > "$log" 2>&1) || true
    echo "$(date '+%H:%M:%S') $E $TAG $name: $(grep -E '^ +Tests ' "$log" | tr -s ' ')"
  done
done
git -C "$C" checkout -q --detach head1122
