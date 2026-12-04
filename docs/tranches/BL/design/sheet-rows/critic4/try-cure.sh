#!/usr/bin/env bash
# try-cure.sh: branch cure4 in trees/critic4 from mbo with one change to land(): once the close
# has landed and the render has let the box go, the close's leg is stopped, which lifts its
# animations from the parts still in the document (the scrim a root keeps). Only to read
# whether the critic's witness and cells pass on so small a change; not a patch for landing.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q -B cure4 mbo
F="$T/src/components/sheet/detents/use.ts"
python3 -I - "$F" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
old = """        travel = null;
        seatFloor(0);
        held.value = null;
        t.value = 0;
        present.value = false;
    }"""
new = """        const leg = travel;
        travel = null;
        seatFloor(0);
        held.value = null;
        t.value = 0;
        present.value = false;
        if (leg) void nextTick(() => leg.stop());
    }"""
assert s.count(old) == 1
open(p, "w").write(s.replace(old, new))
PY
t "$T" add -A; t "$T" commit -q -m "cure4 (critic's trial)"
t "$T" diff mbo cure4 | cat
t "$T" checkout -q rel
