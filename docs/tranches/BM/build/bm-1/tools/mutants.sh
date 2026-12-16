#!/usr/bin/env bash
# Does each part of the cure carry a cell? Takes one part out, runs the live-page cells in one
# engine, and puts it back. Usage: mutants.sh chromium|webkit
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
eng=$1
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
D=$T/src/composables/dark/useGlobalDark.ts
V=$T/src/styles/view-transition.css
K=$L/work/mutant-keep; mkdir -p "$K"; cp "$D" "$V" "$K/"
back() { cp "$K/useGlobalDark.ts" "$D"; cp "$K/view-transition.css" "$V"; }
trap back EXIT
try() { # name file python-replacement-from python-replacement-to
    python3 - "$2" "$3" "$4" <<'PY'
import sys
p,a,b=sys.argv[1:]; s=open(p).read(); assert s.count(a)==1,(s.count(a),a); open(p,"w").write(s.replace(a,b))
PY
    echo "== without $1"; "$L/tools/witness.sh" cure "$eng" "r2-mutants" tests/components/dark-mode-toggle/theme-turn.browser.test.ts -t "${5:-the page stays live}" | grep Tests
    grep -hE "^ +×" "$(ls -t "$L"/readings/r2-mutants/cure/run-"$eng"-*.log | head -1)" | sed 's/.*stays live through the turn > /  red: /' | sort -u | head -12 || true
    back
}
try "the presses handed on" "$D" '        handOn(live);' ''
try "the root un-named" "$D" 'root.style.setProperty("view-transition-name", "none");' ''
try "isDark after the class" "$D" '        markSchemeFlip();
        root.classList' '        shown.value = dark;
        markSchemeFlip();
        root.classList'
try "the target given at the end" "$D" 'if (self.want.dark !== shown.value) head(self.want);' ''
try "the engine's word asked for" "$D" ' &&
            selects(":active-view-transition");' ';'
try "the sheet asked for" "$D" '!ours || ' ''
try "the page's names dropped" "$V" 'view-transition-name: none !important;' '' 'names its own elements'
try "the second look for names" "$D" '            // What the new theme names, or has just drawn with a name.
            unname();' '' 'names its own elements'
