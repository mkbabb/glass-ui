#!/usr/bin/env bash
# Round 3's closing runs after the press cells learned to run a turn again when its busy press
# came after the picture, one heavy run at a time, each through the guard. Chromium first, while another session's long run holds the
# WebKit lock: the witness on the cure and the base, the dark-mode unit files, the cure's bytes
# (v11.3.0's are round 2's, unchanged), the stacks on the dock redesign (its colour form
# repeated) and on BM-3. Then WebKit, one queued run at a time: the witness with dock-host and
# sheet-flip on the cure, the witness on the base, and the two stacks.
# PHASE=webkit skips to the WebKit half; SKIP_UNIT=1 skips the unit files and the bytes, and
# REPEAT=n sets the colour form's repeats on the redesign. A refusal stops the chain where it stands.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
W=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
stop() { if grep -q '\[guarded\] REFUSED:' <<<"$1"; then echo "refused: the chain stops here"; exit 3; fi; }
same() { git -C "$T" diff base | cmp -s - "$L/cure.patch" || { echo "the tree is not the cure"; exit 2; }; }
same
if [ "${PHASE:-}" != webkit ]; then
    for side in cure base; do
        echo "== witness $side chromium"; r=$("$L/tools/witness.sh" "$side" chromium r3 "$W"); echo "$r"; stop "$r"
    done
    if [ -z "${SKIP_UNIT:-}" ]; then
    U=$L/readings/r3-unit; mkdir -p "$U"
    echo "== dark-mode unit files, cure"
    (cd "$T" && ~/.claude/guard/guarded --timeout 15 -- npx vitest run --maxWorkers=2 tests/composables/dark tests/components/dark-mode-toggle.contract.test.ts tests/styles/spring-authority.test.ts tests/styles/prm-no-resurrection.test.ts > "$U/cure.log" 2>&1)
    grep -E "Test Files|Tests " "$U/cure.log" | tail -2; stop "$(cat "$U/cure.log")"
    echo "== bytes, cure"; r=$("$L/tools/bytes.sh" cure 2>&1); echo "$r"; stop "$r"
    fi
    same
    echo "== stack on the dock redesign, chromium"; r=$(REPEAT=${REPEAT:-3} "$L/tools/stack-r3.sh" wi8 chromium 2>&1); echo "$r"; stop "$r"
    same
    echo "== stack on BM-3, chromium"; r=$("$L/tools/stack-r3.sh" bm3 chromium 2>&1); echo "$r"; stop "$r"
    same
fi
echo "== witness, dock-host and sheet-flip, cure webkit"
r=$("$L/tools/witness.sh" cure webkit r3 "$W" tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts); echo "$r"; stop "$r"
echo "== witness base webkit"; r=$("$L/tools/witness.sh" base webkit r3 "$W"); echo "$r"; stop "$r"
same
echo "== stack on the dock redesign, webkit"; r=$("$L/tools/stack-r3.sh" wi8 webkit 2>&1); echo "$r"; stop "$r"
same
echo "== stack on BM-3, webkit"; r=$("$L/tools/stack-r3.sh" bm3 webkit 2>&1); echo "$r"; stop "$r"
same
echo "== round 3's closing runs done"
