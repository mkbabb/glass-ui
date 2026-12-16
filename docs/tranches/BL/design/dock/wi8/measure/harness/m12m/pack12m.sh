#!/usr/bin/env bash
# pack12m.sh: MEASURE-12 part M, the pack for value.js's budget run: `npm pack` of the library built from the one tree
# (.m10-tip, tip 01bbb68e7, src 5fe1aa045; npm's `prepare` builds dist/ there under the guard), written to the worktree's
# .cache/glass-ui-dock12.tgz; its size, file count and sha256 to logs/m12m-pack.log; the tree's dist/ deleted after.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m10-tip"; C="$W/.cache"
mkdir -p "$C/pack12m"
python3 "$H/pm/clean.py" "$T" > "$L/m12m-pack.log" 2>&1 || exit 3
(cd "$T" && ~/.claude/guard/guarded --timeout 20 -- npm pack --pack-destination "$C/pack12m") >> "$L/m12m-pack.log" 2>&1; rc=$?
f=$(ls "$C/pack12m"/*.tgz 2>/dev/null | head -1)
[ -n "$f" ] && mv "$f" "$C/glass-ui-dock12.tgz"
rmdir "$C/pack12m" 2>/dev/null
[ -d "$T/dist" ] && find "${T:?}/dist" -delete
{ echo "rc=$rc"; ls -l "$C/glass-ui-dock12.tgz"; echo "files $(tar -tzf "$C/glass-ui-dock12.tgz" | wc -l | tr -d ' ')"; shasum -a 256 "$C/glass-ui-dock12.tgz"; tar -xzOf "$C/glass-ui-dock12.tgz" package/package.json | python3 -c "import json,sys; d=json.load(sys.stdin); print('name', d['name'], 'version', d['version'])"; } >> "$L/m12m-pack.log" 2>&1
[ -f "$C/glass-ui-dock12.tgz" ]
