#!/usr/bin/env bash
# pack11m.sh: MEASURE-11 part M, the pack for value.js's budget run: `npm pack` of the library built from the one tree
# (.m10-tip, src 51be9b238; npm's `prepare` builds dist/ there under the guard), written to the worktree's
# .cache/glass-ui-dock11.tgz; its size, file count and sha256 to logs/m11m-pack.log; the tree's dist/ deleted after.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m10-tip"; C="$W/.cache"
mkdir -p "$C/pack11m"
python3 "$H/pm/clean.py" "$T" > "$L/m11m-pack.log" 2>&1 || exit 3
(cd "$T" && ~/.claude/guard/guarded --timeout 20 -- npm pack --pack-destination "$C/pack11m") >> "$L/m11m-pack.log" 2>&1; rc=$?
f=$(ls "$C/pack11m"/*.tgz 2>/dev/null | head -1)
[ -n "$f" ] && mv "$f" "$C/glass-ui-dock11.tgz"
rmdir "$C/pack11m" 2>/dev/null
[ -d "$T/dist" ] && find "${T:?}/dist" -delete
{ echo "rc=$rc"; ls -l "$C/glass-ui-dock11.tgz"; echo "files $(tar -tzf "$C/glass-ui-dock11.tgz" | wc -l | tr -d ' ')"; shasum -a 256 "$C/glass-ui-dock11.tgz"; tar -xzOf "$C/glass-ui-dock11.tgz" package/package.json | python3 -c "import json,sys; d=json.load(sys.stdin); print('name', d['name'], 'version', d['version'])"; } >> "$L/m11m-pack.log" 2>&1
[ -f "$C/glass-ui-dock11.tgz" ]
