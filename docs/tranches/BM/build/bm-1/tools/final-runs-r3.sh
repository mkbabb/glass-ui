#!/usr/bin/env bash
# Round 3's closing runs, one heavy run at a time, each through the guard: the mutants a disk
# refusal stopped, the press probe's new cases, the witness on the cure and the base in each
# engine, the dock's and the sheet's own tests on the cure, the dark-mode unit files, and the
# library's bytes on each side. A refusal stops the chain where it stands.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
W=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
# The guard's refusal line; its zone warning also holds the word, so match the line's head.
stop() { if grep -q '\[guarded\] REFUSED:' <<<"$1"; then echo "refused: the chain stops here"; exit 3; fi; }
# SKIP_TO=probe|witness starts later in the chain, after a stop.
if [ -z "${SKIP_TO:-}" ]; then
    r=$(FROM=${FROM:-3} "$L/tools/mutants-r3.sh" chromium 2>&1); echo "$r"; stop "$r"
fi
for side in ${PROBE_SIDES:-cure base}; do
    [ "${SKIP_TO:-}" = witness ] && break
    r=$(ONLY_KEY=1 "$L/tools/probe-run.sh" "$side" chromium probe-press-whole.mjs 2>&1); echo "$r" | grep -E "REFUSED|log:"; stop "$r"
done
for eng in chromium webkit; do
    for side in cure base; do
        echo "== witness $side $eng"; r=$("$L/tools/witness.sh" "$side" "$eng" r3 "$W"); echo "$r"; stop "$r"
    done
    echo "== dock-host and sheet-flip, cure $eng"
    r=$("$L/tools/witness.sh" cure "$eng" r3-final tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts); echo "$r"; stop "$r"
done
U=$L/readings/r3-unit; mkdir -p "$U"
echo "== dark-mode unit files, cure"
(cd "$T" && ~/.claude/guard/guarded --timeout 15 -- npx vitest run --maxWorkers=2 tests/composables/dark tests/components/dark-mode-toggle.contract.test.ts tests/styles/spring-authority.test.ts tests/styles/prm-no-resurrection.test.ts > "$U/cure.log" 2>&1)
grep -E "Test Files|Tests |REFUSED" "$U/cure.log" | tail -3; stop "$(cat "$U/cure.log")"
echo "== bytes"; r=$("$L/tools/bytes.sh" cure; "$L/tools/bytes.sh" base); echo "$r"
echo "== round 3's closing runs done"
