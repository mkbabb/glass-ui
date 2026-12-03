#!/usr/bin/env bash
# variant-turns.sh: the plate's reduced cross-fade with its two fades in turn (the new copy
# in over the first half of the 140 ms, then the old ones out over the second), built as a
# slim-dist only (trees/r2-turns) from trees/r2-cure; the cure's file is put back and its
# slim-dist rebuilt. For the owner's choice on the overlap; not a patch.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/r2-cure"
F=src/components/dock/composables/dockMorphMeasure.ts
test -d "$T/.git"
git -C "$T" diff --quiet -- "$F"
python3 - "$T/$F" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
edits = [
    ('''        const fadeOut = (el: HTMLElement, from: number) =>
            el.animate([{ opacity: from }, { opacity: 0 }], timing);''',
     '''        const half = { ...timing, duration: timing.duration / 2 };
        const leaves: Animation[] = [];
        const fadeOut = (el: HTMLElement, from: number) => {
            const run = el.animate([{ opacity: from }, { opacity: 0 }], { ...half, delay: half.duration });
            leaves.push(run);
            return run;
        };'''),
    ('''        const enter = entering.animate([{ opacity: 0 }, { opacity: 1 }], timing);''',
     '''        entering.animate([{ opacity: 0 }, { opacity: 1 }], half);
        const enter = leaves[leaves.length - 1];'''),
]
for a, b in edits:
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, "w").write(s)
PY
bash "$LANE/tools/r2/slim/build.sh" "$T"
mkdir -p "$LANE/trees/r2-turns"
rm -rf "$LANE/trees/r2-turns/slim-dist"
cp -R "$T/slim-dist" "$LANE/trees/r2-turns/slim-dist"
git -C "$T" checkout -- "$F"
bash "$LANE/tools/r2/slim/build.sh" "$T"
git -C "$T" diff --quiet -- "$F" && echo "the cure's file is back"
