#!/bin/zsh
# The 11.1.1 third close: an exits-gate cell that failed in the gate, read again alone and repeated
# three times on the head tree, on its own server at 5356. Called through a link named
# res-ex-<name>-<step>.sh; lists/ex-<name> holds the project on its first line and the -g title on
# its second. Writes exits/res-<name>-<step>.{log,json}.
set -u
C=${0:A:h:h:h}; X=$C/exits; T=${C:h:h:h:h}/.cache/close-full/head/tree
n=${${0:t:r}#res-ex-}; name=${n%-*}
proj=$(sed -n 1p $C/lists/ex-$name); g=$(sed -n 2p $C/lists/ex-$name)
cd $T/tests-visual
echo "$(date '+%F %T') res-$n start proj=$proj load=$(sysctl -n vm.loadavg | tr -d '{}' | xargs)" >> $X/runs.out
GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT=5356 GLASS_UI_DEMO_URL=http://localhost:5356 PI_REPORT=$X/res-$n.json \
  npx playwright test -c release-11-1-1.config.ts --project=$proj --workers=1 -g "$g" --repeat-each=3 > $X/res-$n.log 2>&1
rc=$?
echo "$(date '+%F %T') res-$n exit $rc load $(sysctl -n vm.loadavg | tr -d '{}' | xargs) $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' $X/res-$n.log | tr -s ' ' | tr '\n' ' ')" >> $X/runs.out
exit $rc
