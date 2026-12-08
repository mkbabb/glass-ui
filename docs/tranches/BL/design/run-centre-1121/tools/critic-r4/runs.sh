#!/usr/bin/env bash
# runs.sh <chromium|webkit>: the round-4 critic's batch for one engine, run inside ONE guarded
# call (WebKit under `guarded --exclusive webkit`). In turn, one browser at a time:
#   1. the round-3 critic's `hold` scene (tools/critic-r3/critic3.mjs), HOLD_MS 80 then 120, on
#      base-br (11.2.1), r3 (round 3's row) and row4 (round 4's row), in the document and in a
#      shadow root, at 390 and 1440, full motion and Reduce Motion, unless SKIP_HOLD=1;
#   2. the edge cells (critic4.mjs) on base-br and row4, unless SKIP_EDGES=1;
#   3. the repo's run-press, run-centre and exit-clock browser tests on row4, and run-press with
#      useDockRun.ts taken back to round 3's row and with every focusin's reach taken out,
#      each put back after, unless SKIP_TESTS=1.
# Pages: trees/k2/k3page-dist-<ref>, built by tools/critic-r3/build.sh.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/k2
E="$1"
O=$L/readings/critic-r4
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ "$(git -C "$T" branch --show-current)" = r4 ] || { echo "tree not on r4"; exit 1; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$O"
cd "$L" || exit 1
HOLD_CTX=light-390-fine-full,light-390-fine-reduce,dark-1440-fine-full,dark-1440-fine-reduce
if [ "${SKIP_HOLD:-0}" != 1 ]; then
  for ms in 80 120; do
    echo "$(date '+%H:%M:%S') hold $ms $E"
    TREES=base-br,r3,row4 SCENES=hold MOUNTS=0,1 HOLD_MS=$ms node tools/critic-r3/critic3.mjs "$E" "$O/$E-hold$ms.json" "$HOLD_CTX" > "$O/$E-hold$ms.log" 2>&1 || echo "hold $ms exit $?"
  done
fi
if [ "${SKIP_EDGES:-0}" != 1 ]; then
  echo "$(date '+%H:%M:%S') edges $E"
  node tools/critic-r4/critic4.mjs "$E" "$O/$E-edges-full.json" light-390-fine-full,dark-1440-fine-full,dark-390-coarse-full > "$O/$E-edges-full.log" 2>&1 || echo "edges full exit $?"
  SCENES=tab,prog,progps,centred node tools/critic-r4/critic4.mjs "$E" "$O/$E-edges-reduce.json" light-390-fine-reduce,dark-1440-fine-reduce > "$O/$E-edges-reduce.log" 2>&1 || echo "edges reduce exit $?"
fi
if [ "${SKIP_TESTS:-0}" != 1 ]; then
  B="node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1"
  echo "$(date '+%H:%M:%S') browser tests $E"
  for t in run-press run-centre; do
    (cd "$T" && GLASS_BROWSER="$E" $B "tests/components/custom/dock/$t.browser.test.ts" > "$O/browser-$t-$E-row4.log" 2>&1) || true
  done
  (cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-row4.log" 2>&1) || true
  F=src/components/dock/composables/useDockRun.ts
  git -C "$T" show "r3:$F" > "$T/$F"
  (cd "$T" && GLASS_BROWSER="$E" $B tests/components/custom/dock/run-press.browser.test.ts > "$O/browser-run-press-$E-r3.log" 2>&1) || true
  git -C "$T" checkout -q HEAD -- "$F"
  # No focus reaches at all: does the key case still pass (the engine's own focus scroll)?
  sed -i '' 's/if (event.type === "focusin" \&\& !ring) return;/if (event.type === "focusin") return;/' "$T/$F"
  grep -c 'if (event.type === "focusin") return;' "$T/$F"
  (cd "$T" && GLASS_BROWSER="$E" $B tests/components/custom/dock/run-press.browser.test.ts > "$O/browser-run-press-$E-nofocusreach.log" 2>&1) || true
  git -C "$T" checkout -q HEAD -- "$F"
  git -C "$T" status --porcelain --untracked-files=no -- src
  for f in "$O"/browser-*-"$E"-*.log; do echo "$(basename "$f"): $(grep -hE 'Tests ' "$f" | tr -s ' ')"; done
fi
echo "$(date '+%H:%M:%S') done $E"
