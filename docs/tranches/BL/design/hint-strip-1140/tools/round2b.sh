#!/usr/bin/env bash
# round2b.sh <engine>: the gate read again on the corners lane's patch of 06:32 (gate.sh
# r2b), on one engine, one browser run after another: versus.mjs's gate cells (the paint
# pair against the corners tree, the rail, the bridge, the dock taps) and the witness on
# the gate. On WebKit, also the witness on the round-2 cure. Run under the guard (WebKit
# under --exclusive webkit).
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140 || exit 2
E="$1"
node tools/versus.mjs --engine "$E" --label r2b --pairs gate:shape --rails gate --bridges gate --docks gate
node tools/witness.mjs --dist trees/dist-gate --engine "$E" --label gate-r2b
if [ "$E" = webkit ]; then node tools/witness.mjs --dist trees/dist-cure --engine "$E" --label cure-r2; fi
