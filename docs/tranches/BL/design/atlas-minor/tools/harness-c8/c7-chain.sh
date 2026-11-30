#!/usr/bin/env bash
# c7-chain.sh <build|chromium|webkit> (round 7 critic). Serves the critic's trees inside each
# guarded call, so the guard stops the servers with it:
#   c7-base  (release/11.1.2 at 980ecba68)                         :5491
#   c7-r6    (the head with round 6's cure, tools/cure-r6.patch)   :5492
#   c7-cure  (the head with round 7's rows)                        :5493
#   c7-pbase (the head with the phone's cure and dock-frames')     :5494
#   c7-phone (c7-pbase with the rows, M-4 as its over-phone cut)   :5495
#   build     builds the five trees (build-tree.sh), one guarded call
#   chromium  Chromium's software lane, one guarded call
#   webkit    one hold of the WebKit lock; once it holds the lock it waits for a Chromium step of
#             this seat in flight, so one heavy run at a time. Nothing is retried.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-c7"; L="$ITEM/tools/logs-c7"
G=~/.claude/guard/guarded
E="$1"
TREES="c7-base:5491 c7-r6:5492 c7-cure:5493 c7-pbase:5494 c7-phone:5495"
for pair in $TREES; do [ -d "$T/${pair%%:*}/.git" ] || { echo "no tree ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$HERE\""
ENG=$E
HELD="dialog-held-escape-1440,dialog-held-back-1440"
CELLS="set -x; node r7-zero.mjs $ENG base=5491,r6=5492,cure=5493,phone=5495 $D/zero-$ENG.json \
 ; node c7-probe.mjs $ENG base=5491,r6=5492,cure=5493,phone=5495 $D/c7-$ENG.json \
 ; node r7-tint.mjs $ENG base=5491,r6=5492,cure=5493 $D/tint-$ENG-light.json scheme=light \
 ; node r7-tint.mjs $ENG r6=5492,cure=5493 $D/tint-$ENG-dark.json scheme=dark \
 ; node r6-fold.mjs $ENG 5493 $D/fold-$ENG-cure.json fold-rm-1440,fold-rm-atlas-1440,fold-resize-1440 \
 ; node probe.mjs $ENG 5495 $D/builder-$ENG-phone.json dialog-1440,dialog-heavy-1440,dialog-deep-1440,dialog-rm-1440,sticky-1440 \
 ; node r6-fold.mjs $ENG 5495 $D/held-$ENG-phone.json $HELD"

case "$E" in
build)
    $G --timeout 20 -- bash -c "set -e; for t in c7-base c7-r6 c7-cure c7-pbase c7-phone; do \"$HERE/build-tree.sh\" \"$T/\$t\" > \"$L/build-\$t.log\" 2>&1 && echo \"built \$t\"; done"
    ;;
chromium)
    touch "$L/ch-step"
    set +e
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium rc=$rc"
    ;;
webkit)
    echo "$(date +%T) webkit queued"
    set +e
    $G --exclusive webkit --timeout 30 -- bash -c "while [ -e \"$L/ch-step\" ]; do sleep 2; done; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit done\"" > "$L/chain-webkit.log" 2>&1
    echo "$(date +%T) webkit rc=$?"
    ;;
*) echo "usage: $0 build|chromium|webkit" >&2; exit 2 ;;
esac
