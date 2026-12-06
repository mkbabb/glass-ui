#!/usr/bin/env bash
# trees/s1: a git archive of release/11.2.0 as it stands, without the top-level docs/,
# its own git root, node_modules a link to the main checkout's. Branch rel = the head.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
[ -e "$T" ] && { echo "$T exists" >&2; exit 1; }
HEAD=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 local $HEAD"
echo "origin $(git -C "$REL" rev-parse origin/release/11.2.0 2>/dev/null || echo none)"
echo "ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -f1)"
mkdir -p "$T"
git -C "$REL" archive "$HEAD" -- . ':(exclude,top)docs' | tar -x -C "$T"
ln -s "$MAIN/node_modules" "$T/node_modules"
git -C "$T" init -q -b rel
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
printf 'node_modules\ndist\n' >> "$T/.git/info/exclude"
t "$T" add -A
t "$T" -c user.name=seat -c user.email=seat@local commit -q -m "release/11.2.0 at $HEAD"
echo "tree $(t "$T" rev-parse 'HEAD^{tree}')"
du -sh "$T" | cut -f1
