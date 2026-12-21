#!/usr/bin/env bash
# cleantree14.sh <ref>: MEASURE-14 part H.1 (RU-392, RU-428): the specs and units run on a clean tree laid at <ref>, not on
# the measure tree, whose demo/ holds the measure's pages. The clean tree is .m13-1131 (v11.3.1's, the one tree that
# version needs), laid at <ref> by `git archive` written over it, with nothing of the measure's in it; no file is removed
# by any route, so the files the last ref had and <ref> lacks stay, and are listed in <tree>/.leftover (every path under
# src/, tests/ and tests-visual/ that <ref>'s tree does not hold), for the unit run to exclude. <tree>/.ref names <ref>.
# M lays it at the tip for G-14's specs and the units, then back at v11.3.1 for the snapshot. Log: logs/m14/build.log.
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; V="$W/.m13-1131"; REF="$1"; H="$(cd "$(dirname "$0")/.." && pwd)"
git -C "$W" archive "$REF" -- . ':(exclude)docs' | tar -x -C "$V"; echo "$REF" > "$V/.ref"
[ -e "$V/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$V/node_modules"
python3 -I - "$W" "$V" "$REF" <<'PY' > "$V/.leftover"
import os, subprocess, sys
W, V, REF = sys.argv[1:4]
have = set(subprocess.run(["git", "-C", W, "ls-tree", "-r", "--name-only", REF, "--", "src", "tests", "tests-visual"], capture_output=True, text=True).stdout.split())
for top in ("src", "tests", "tests-visual"):
    for root, _, files in os.walk(os.path.join(V, top)):
        for f in files:
            p = os.path.relpath(os.path.join(root, f), V)
            if p not in have: print(p)
PY
echo "$(date '+%F %T') clean tree .m13-1131 laid at $REF: $(wc -l < "$V/.leftover" | tr -d ' ') leftover files of the last ref (listed in .leftover)" >> "$H/../logs/m14/build.log"
tail -1 "$H/../logs/m14/build.log"
