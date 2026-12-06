#!/usr/bin/env bash
# units.sh: (1) the hand-over's two test files from cure3 over rel's, round 2's and h3's source,
# and each ready row's test file from its branch over rel's source (red on rel); (2) on cure3 and
# three, a library build, then the unit folders the rows touch and the public surface over it, two
# workers; vue-tsc over the source and the tests on cure3. The tree ends on rel, clean.
#   guarded --timeout 40 -- bash critic/r3/units.sh
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r3/lib.sh
[ -d "$K" ] || { echo "no tree $K"; exit 9; }
finish() { rm -rf "$K/dist"; k "$K" checkout -q -f rel; k "$K" clean -q -fd -e node_modules; k "$K" status --short | head -3; }
trap finish EXIT
vt() { ( cd "$K" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "^\s+(×|✓) |Test Files|Tests " | sed -E 's/ [0-9]+ms$//' | sort | uniq -c | sort -rn | head -40 ) || true; }
over() { # over <branch> <from-branch> <files...>: from-branch's test files over branch's source
  local b=$1 from=$2; shift 2
  [ -z "$(k "$K" status --porcelain)" ] || { echo "refused: not clean"; exit 9; }
  k "$K" checkout -q "$b"
  k "$K" checkout "$from" -- "$@"
  echo "== $(date +%T) $from's $(echo "$@" | tr ' ' '\n' | xargs -n1 basename | tr '\n' ' ') over $b's source"
  vt "$@" | grep -E "×|Tests "
  k "$K" checkout -q -f "$b"; k "$K" clean -q -fd -e node_modules
}
H="tests/components/sheet/sheet-handover.test.ts tests/components/sheet/sheet-floor-reopen.test.ts"
for b in rel handover2 h3; do over "$b" cure3 $H; done
over rel wheel tests/components/sheet/sheet-wheel.test.ts
over rel armed tests/components/sheet/sheet-armed-lost.test.ts
over rel offscrim tests/components/dialog/ModalOverlay.test.ts
for b in cure3 three; do
  [ -z "$(k "$K" status --porcelain)" ] || { echo "refused: not clean"; exit 9; }
  k "$K" checkout -q "$b"
  echo "== $(date +%T) build on $b (tree $(k "$K" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$K" && node node_modules/vite/bin/vite.js build --logLevel error > /dev/null 2>&1 && echo "build rc=0" || echo "build rc=$?" )
  PACK="$TREES/k3-pack"; mkdir -p "$PACK"; rm -f "$PACK"/*.tgz
  ( cd "$K" && npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack rc=$?" )
  bytes=$(tar -xOzf "$(ls "$PACK"/*.tgz | head -1)" | wc -c | tr -d ' ')
  echo "unpacked bytes $bytes; .bundle-ratchet $(cat "$K/.bundle-ratchet"); difference $(( bytes - $(cat "$K/.bundle-ratchet") ))"
  rm -rf "$PACK"
  echo "== $(date +%T) units on $b"
  ( cd "$K" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/_shared tests/components/select tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/public-surface.spec.ts 2>&1 | grep -E "×|FAIL|Test Files|Tests " | sort -u | tail -20 ) || true
  if [ "$b" = cure3 ]; then
    echo "== $(date +%T) vue-tsc on $b"
    ( cd "$K" && { node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$CR/tsc-src.log" 2>&1 && echo "src rc=0" || echo "src rc=$?"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$CR/tsc-test.log" 2>&1 && echo "tests rc=0" || echo "tests rc=$?"; grep -c "error TS" "$CR/tsc-test.log" | sed "s/^/tests errors: /"; } ) || true
  fi
  rm -rf "$K/dist"; k "$K" checkout -q -f "$b"; k "$K" clean -q -fd -e node_modules
done
echo "== $(date +%T) done"
