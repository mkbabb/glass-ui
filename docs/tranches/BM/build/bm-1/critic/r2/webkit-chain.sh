#!/usr/bin/env bash
# Critic round 2's WebKit runs, one after another, each its own guarded --exclusive webkit run.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1/critic/r2
echo "== witness cure webkit $(date +%H:%M)"; $D/run.sh cure webkit witness tests/components/dark-mode-toggle/theme-turn.browser.test.ts
echo "== probe cure webkit (press, apps) $(date +%H:%M)"; $D/probe-run.sh cure webkit press > /dev/null 2>&1; $D/probe-run.sh cure webkit apps > /dev/null 2>&1; ls $D/probe/ | grep webkit
echo "== probe base webkit (press) $(date +%H:%M)"; $D/probe-run.sh base webkit press > /dev/null 2>&1
echo "== dock-host cure webkit $(date +%H:%M)"; $D/run.sh cure webkit dockhost tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts
echo "== witness base webkit $(date +%H:%M)"; $D/run.sh base webkit witness tests/components/dark-mode-toggle/theme-turn.browser.test.ts
echo "== done $(date +%H:%M)"
