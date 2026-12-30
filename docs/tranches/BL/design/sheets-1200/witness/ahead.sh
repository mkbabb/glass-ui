#!/bin/bash
# ahead.sh: lays the stack of the lanes ahead (branch ahead-base2) and this lane's cure on it (ahead2). fbd0e49 is
# release/11.5.0 at ef67abfac with names-1200 and scroll-1200. The one settlement is between other lanes: corners-1200's
# newer patch meets names-1200 in two files, where both have taken the same lines away.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; W=$S/trees/w; [ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ]
g() { git -C "$W" "$@"; }
lay() { ls -lT "$1" | awk '{print $6,$7,$8,$10}'; g apply --3way --index "$1" 2>&1 | grep 'with conflicts' || true; }
clean() { ! g grep -nE '^(<<<<<<<|>>>>>>>) ' -- src tests demo scripts; }
g reset -q --hard; g checkout -q -B ahead2 fbd0e49
lay "$S/../corners-1200/cure-on-1150.patch"
python3 - "$W" <<'PY'
import re, sys
for f, keep in (('src/components/tabs/SegmentedTabs.vue', ''), ('src/styles/tokens/manifest.ts', '        "--shadow-card", "--shadow-dock", "--shadow-modal",\n')):
    p = f'{sys.argv[1]}/{f}'; s = open(p).read(); s = re.sub(r'<<<<<<< ours\n.*?>>>>>>> theirs\n', lambda m: keep, s, flags=re.S); open(p, 'w').write(s)
PY
clean; g add -A; g commit -qm corners-1200
lay "$S/../overlay-1200/cure-on-1150-names-scroll-corners.patch"; clean; g add -A; g commit -qm overlay-1200
ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "$W/node_modules"; g add -A; g commit -qm link || true
g branch -f ahead-base2
lay "$S/cure.patch"; clean; g add -A; g commit -qm sheets-1200
g diff --binary ahead-base2 ahead2 > "$S/cure-on-ahead.patch"; echo ok
