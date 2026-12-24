#!/bin/bash
# round3-webkit.sh: the critic's WebKit reads, one hold of the lock.
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults
date; node $D/harness/critic/cancel.mjs webkit base4 c3; node $D/harness/critic/round3.mjs c3 webkit; date
node $D/harness/witness.mjs c3 webkit route,throws,fling,bound
node $D/harness/witness.mjs c3m webkit weight,status,enter,overlay,fling,states,fields,parts,easing,route,throws; date
