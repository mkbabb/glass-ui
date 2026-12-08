#!/usr/bin/env bash
# tests-on.sh <chromium|webkit> <tag> <test file>...: the head's browser tests (with their
# fixtures) run over a tag's src in the scratch tree trees/t; the log goes to
# readings/tests/<engine>-<tag>-<file>.log. The tests are taken back out after.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
T=$L/trees/t
W=/Users/mkbabb/Programming/.glass-release-1122
E="$1"; TAG="$2"; shift 2
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tracked files dirty in $T"; exit 1; }
git -C "$T" checkout -q --detach "$TAG" || exit 1
COPIED=()
for f in tests/components/custom/dock/run-press.browser.test.ts tests/components/custom/dock/run-press.fixture.ts \
         tests/components/custom/dock/run-centre.browser.test.ts tests/composables/motion/exit-clock.browser.test.ts \
         tests/components/custom/dock/dock-host.browser.test.ts tests/components/custom/dock/dock-host.fixture.ts \
         tests/components/custom/dock/dock-host.fixture.css; do
  git -C "$T" cat-file -e "HEAD:$f" 2>/dev/null || COPIED+=("$f")
  cp "$W/$f" "$T/$f"
done
mkdir -p "$L/readings/tests"
for f in "$@"; do
  name=$(basename "$f" .browser.test.ts)
  (cd "$T" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 "$f" > "$L/readings/tests/$E-$TAG-$name.log" 2>&1) || true
  echo "$E $TAG $name: $(grep -E '^ +Tests ' "$L/readings/tests/$E-$TAG-$name.log" | tr -s ' ')"
done
git -C "$T" checkout -q HEAD -- tests
for f in "${COPIED[@]}"; do rm -f "$T/$f"; done
git -C "$T" status --porcelain -- tests
