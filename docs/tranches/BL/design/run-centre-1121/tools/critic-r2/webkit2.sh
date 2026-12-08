#!/usr/bin/env bash
# webkit2.sh: the round-2 critic's second WebKit batch, run as ONE `guarded --exclusive webkit`
# call: the scenes added after the first batch had started (capsmove, intocur, wordtab) and the
# pixel cells with the phone's fitting run, on base and row. One browser at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
[ -d "$L/trees/k2/.git" ] || exit 1
cd "$L" || exit 1
SCENES=capsmove,intocur,wordtab,pix TREES=base,row node tools/critic-r2/critic2.mjs webkit readings/critic-r2/webkit-critic2b.json light-390-fine-full,light-360-fine-full,dark-1440-fine-full > readings/critic-r2/webkit-critic2b.log 2>&1 || echo "critic2b exit $?"
echo "$(date '+%H:%M:%S') done webkit2"
