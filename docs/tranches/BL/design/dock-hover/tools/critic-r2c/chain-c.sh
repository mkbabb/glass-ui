#!/usr/bin/env bash
# chain-c.sh: the round-2 critic's (critic-r2c) later runs, after chain.sh a and b, one guarded call at a time:
# the critics' unit cases on 11.1.3, the cure and the 11.1.4 tree (the cure with press-idle.patch), the dock suites
# on the 11.1.4 tree, the along cells in Chromium and WebKit, and the invitation's preview read in Chromium and WebKit.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r2c
R=$H/readings/critic-r2c
G=$HOME/.claude/guard/guarded
STEPS=$R/chain-c.log
step() {
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    echo "[$(date +%H:%M:%S)] end $name exit $?" >> "$STEPS"
}
CRIT="tests/components/custom/dock/GlassDock.persistent-hover.critic.test.ts tests/components/custom/dock/GlassDock.persistent-hover.critic-r2c.test.ts"
step unit-critics-base $G --timeout 15 -- "$S/unit.sh" r2c-base critics-base $CRIT
step unit-critics-cure $G --timeout 15 -- "$S/unit.sh" r2c-cure critics-cure $CRIT
step unit-dock-1114 $G --timeout 20 -- "$S/unit.sh" r2c-1114 dock-1114 tests/components/custom/dock/
step probe-chromium-along $G --timeout 20 -- node "$S/probe.mjs" chromium "$R/chromium-along.json" along,alongFast base,cure all
step invite-chromium $G --timeout 15 -- node "$S/invite-read.mjs" chromium "$R/invite-chromium.json"
step probe-webkit-along $G --exclusive webkit --timeout 25 -- node "$S/probe.mjs" webkit "$R/webkit-along.json" along,alongFast base,cure two
step invite-webkit $G --exclusive webkit --timeout 15 -- node "$S/invite-read.mjs" webkit "$R/invite-webkit.json"
echo "[$(date +%H:%M:%S)] chain c done" >> "$STEPS"
