#!/usr/bin/env bash
# variants.sh: two candidate builds of the rim for the WebKit first-frame reading, each a
# slim-dist only (trees/r2-fixA, trees/r2-fixB), built from trees/r2-cure with one edit to
# the glide call, then the cure's own file put back and its slim-dist rebuilt.
#   A  the glide's start time set to the timeline's time at once
#   B  a style read at once after the glide is made
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/r2-cure"
F=src/components/scroll-progress-rim/ScrollProgressRim.vue
test -d "$T/.git"
git -C "$T" diff --quiet -- "$F"
edit() {
    python3 - "$T/$F" "$1" <<'PY'
import sys
p, v = sys.argv[1], sys.argv[2]
s = open(p).read()
a = '''        el.animate(
            { "--scroll-progress-rim-lag": [(prev - next) * 100, 0] },
            { duration: ms, easing: clock.transitionTimingFunction || "ease", composite: "add" },
        );'''
b = {"A": '''        const glide = el.animate(
            { "--scroll-progress-rim-lag": [(prev - next) * 100, 0] },
            { duration: ms, easing: clock.transitionTimingFunction || "ease", composite: "add" },
        );
        const t = document.timeline?.currentTime;
        if (t != null) glide.startTime = t;''',
     "B": '''        el.animate(
            { "--scroll-progress-rim-lag": [(prev - next) * 100, 0] },
            { duration: ms, easing: clock.transitionTimingFunction || "ease", composite: "add" },
        );
        void getComputedStyle(el).getPropertyValue("--scroll-progress-rim-lag");'''}[v]
assert s.count(a) == 1
open(p, "w").write(s.replace(a, b))
PY
}
for v in A B; do
    edit "$v"
    bash "$LANE/tools/r2/slim/build.sh" "$T"
    mkdir -p "$LANE/trees/r2-fix$v"
    rm -rf "$LANE/trees/r2-fix$v/slim-dist"
    cp -R "$T/slim-dist" "$LANE/trees/r2-fix$v/slim-dist"
    git -C "$T" checkout -- "$F"
done
bash "$LANE/tools/r2/slim/build.sh" "$T"
git -C "$T" diff --quiet -- "$F" && echo "the cure's file is back"
