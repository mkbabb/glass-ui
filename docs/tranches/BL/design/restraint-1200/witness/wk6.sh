#!/bin/bash
# wk6.sh: the painted controls in WebKit, on this round's build and on round 3's. It waits for the lock, so it reads whatever r4 is then.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
R=../readings; echo "wk6 begins $(date +%T) r4 $(stat -f %Sm -t %T builds/r4/index.html)" >> $R/wkq4.log
for b in r4 r3; do ONLY=sites TAG=-sites node masks.mjs $b webkit > $R/masks-$b-sites-webkit.log 2>&1; echo "wk6 $b $? $(date +%T)" >> $R/wkq4.log; done
