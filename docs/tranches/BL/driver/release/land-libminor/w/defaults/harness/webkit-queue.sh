#!/bin/bash
# webkit-queue.sh: the round's WebKit reads under one hold of the lock; a label not built by then is skipped and said so.
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults
one() { echo "== $1 $2 $(date +%H:%M:%S)"; if test -f "$F/trees/out/$1/READY"; then node "$F/harness/witness.mjs" "$1" webkit "$2"; else echo "skipped, not built"; fi; }
one cure5 route,throws,bound,hold,press,place,fade
one merged5 route,throws,bound,hold,press,place,fade,fields
one base4 route,throws,bound
one cure4 route,throws,bound
echo "== end $(date +%H:%M:%S)"
