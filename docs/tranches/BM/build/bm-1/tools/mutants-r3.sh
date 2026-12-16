#!/usr/bin/env bash
# Round 3's parts of row 2: takes each out in turn, runs the live-page cells in one engine, and
# puts the file back. Usage: [FROM=n] mutants-r3.sh chromium|webkit
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
eng=$1
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
D=$T/src/composables/dark/useGlobalDark.ts
K=$L/work/mutant-keep; mkdir -p "$K"; cp "$D" "$K/useGlobalDark.ts"
back() { cp "$K/useGlobalDark.ts" "$D"; }
trap back EXIT
# FROM=n starts at the n-th mutant (1-based), to rerun the ones a refusal stopped.
n=0
try() { # name from to
    n=$((n + 1)); [ "$n" -ge "${FROM:-1}" ] || return 0
    python3 - "$D" "$2" "$3" <<'PY'
import sys
p,a,b=sys.argv[1:]
a=open(a[1:]).read() if a.startswith("@") else a
b=open(b[1:]).read() if b.startswith("@") else b
s=open(p).read(); assert s.count(a)==1,(s.count(a),a[:80]); open(p,"w").write(s.replace(a,b))
PY
    echo "== without $1"; res=$("$L/tools/witness.sh" cure "$eng" "r3-mutants" tests/components/dark-mode-toggle/theme-turn.browser.test.ts -t "the page stays live")
    echo "$res" | grep -E "Tests|REFUSED" || true
    if echo "$res" | grep -q '\[guarded\] REFUSED:' ; then echo "refused: stopping at mutant $n"; exit 3; fi
    grep -hE "^ +×" "$(ls -t "$L"/readings/r3-mutants/cure/run-"$eng"-*.log | head -1)" | sed 's/.*stays live through the turn > /  red: /; s/ [0-9]*ms$//' | sort -u | head -24 || true
    back
}
try "the presses handed on" '        handOn(live);' ''
try "the whole press (round 2's hand-on, the click alone)" "@$L/work/handon-r3.txt" "@$L/work/handon-r2.txt"
try "the focus the down moves" '            if (e.type === "mousedown" && ok) focusAt(to, e.clientX, e.clientY);' ''
try "the ring as a press shows it" '{ preventScroll: true, focusVisible: typed }' '{ preventScroll: true }'
try "the caret under the point" '        if (at && at.offsetNode === el)
            (el as HTMLInputElement).setSelectionRange?.(at.offset, at.offset);
        else if (at && el.contains(at.offsetNode))
            getSelection()?.collapse(at.offsetNode, at.offset);' ''
try "the listeners dropped as the press ends" '    const stop = () => PRESS.forEach((k) => removeEventListener(k, take, true));' '    const stop = () => {};'
