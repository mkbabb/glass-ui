#!/usr/bin/env bash
# fix-read.sh: the record's 11.2.0 item for the empty summary's seat claim (fix-empty-claim.py) read in trees/critic-r4:
# written into the merged file, the dock suites whole with the round-3 and round-4 critics' files, a witness page
# (trees/critic-r4-page-fix), then the resolved file put back and checked against the index. Each heavy step under its
# own guarded call; logs in readings/critic-r4/, steps in chain-fix.log.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r4
R=$H/readings/critic-r4
M=$H/trees/critic-r4
G=$HOME/.claude/guard/guarded
STATE=src/components/dock/composables/useDockState.ts
STEPS=$R/chain-fix.log
step() { local name=$1; shift; echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"; "$@" > "$R/$name.log" 2>&1; local rc=$?; echo "[$(date +%H:%M:%S)] end $name exit $rc" >> "$STEPS"; return $rc; }
[ -d "$M" ] && [ "$(git -C "$M" rev-parse --show-toplevel)" = "$M" ] || { echo "not the clone's top: $M"; exit 2; }
git -C "$M" diff --quiet -- "$STATE" || { echo "the merged file is not the staged resolution"; exit 2; }
if step fix-on bash -c "python3 '$S/fix-empty-claim.py' '$M/$STATE' && git -C '$M' diff -- '$STATE'"; then
    step unit-dock-fix $G --timeout 25 -- "$S/unit.sh" "$M" "$S/GlassDock.critic-r4.test.ts,$H/tools/critic-r3/GlassDock.critic-r3.test.ts" tests/components/custom/dock/
    step build-page-fix $G --timeout 15 -- "$S/build-witness.sh" "$M" "$H/trees/critic-r4-page-fix"
fi
step fix-off bash -c "cp '$H/merge/$STATE' '$M/$STATE' && git -C '$M' diff --quiet -- '$STATE' && echo 'restored: the working file equals the staged resolution'"
echo "[$(date +%H:%M:%S)] fix done" >> "$STEPS"
