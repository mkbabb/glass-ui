#!/usr/bin/env bash
# pack14m.sh: MEASURE-14 part M (m13m/pack13m.sh writing .cache/glass-ui-dock14.tgz, its log in logs/m14m). pack13m.sh: MEASURE-13 part M, the pack for value.js's budget run: `npm pack` of the library built from the one tree
# (.s13-tree at the tip; npm's `prepare` builds dist/ there under the guard), written to the worktree's
# .cache/glass-ui-dock14.tgz; its size, file count, sha256 and package name and version to logs/m14m/pack.log. Nothing is
# removed: the tree's dist/ stays (it is the build G-16 read).
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m14m"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.s13-tree"; C="$W/.cache"
mkdir -p "$C/pack14m"
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" > "$L/pack.log" 2>&1 || exit 3
(cd "$T" && ~/.claude/guard/guarded --timeout 20 -- npm pack --pack-destination "$C/pack14m") >> "$L/pack.log" 2>&1; rc=$?
f=$(ls "$C/pack14m"/*.tgz 2>/dev/null | head -1)
[ -n "$f" ] && mv "$f" "$C/glass-ui-dock14.tgz"
rmdir "$C/pack14m" 2>/dev/null
{ echo "rc=$rc"; ls -l "$C/glass-ui-dock14.tgz"; echo "files $(tar -tzf "$C/glass-ui-dock14.tgz" | wc -l | tr -d ' ')"; shasum -a 256 "$C/glass-ui-dock14.tgz"; tar -xzOf "$C/glass-ui-dock14.tgz" package/package.json | python3 -c "import json,sys; d=json.load(sys.stdin); print('name', d['name'], 'version', d['version'])"; } >> "$L/pack.log" 2>&1
[ -f "$C/glass-ui-dock14.tgz" ]
