#!/usr/bin/env bash
# The critic's serial chain: the lane's witness on the base, the cure and the dock redesign's
# tip with the cure, in both engines, and the WebKit leg of the second probe.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1; T=$L/trees/c1; O=$L/critic
G=~/.claude/guard/guarded
w() { # dir engine label files...
    local d=$1 e=$2 l=$3; shift 3; [ -d "$d/src" ] || return 1
    local lock=(); [ "$e" = webkit ] && lock=(--exclusive webkit)
    (cd "$d" && $G ${lock[@]+"${lock[@]}"} --timeout 30 -- env GLASS_BROWSER=$e npx vitest run --config vitest.browser.config.ts --no-file-parallelism --reporter=verbose "$@") > "$O/r1-$l-$e.log" 2>&1
    echo "$l $e: $(grep -E '^ +Tests |REFUSED' "$O/r1-$l-$e.log" | tr -s ' ')"
}
TT=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
DH=tests/components/custom/dock/dock-host.browser.test.ts
$G --exclusive webkit --timeout 10 -- node $O/r1b-probe.mjs cure webkit > $O/r1b-webkit.log 2>&1
w $T/basesrc chromium base $TT
w $T chromium cure $TT $DH
w $T/wi8 chromium wi8 $TT $DH
w $T/basesrc webkit base $TT
w $T webkit cure $TT $DH
w $T/wi8 webkit wi8 $TT $DH
echo done
