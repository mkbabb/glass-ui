#!/usr/bin/env bash
# lay15.sh <ref> <name> [nodist]: the fifteenth pass, H.2 (RU-480). Lays <ref> by `git archive` (docs/ left out) into its
# own empty directory <worktree>/.m15-<name>, never over another ref, and builds its own dist/ there (the package's own
# build), so dev-warnings reads the ref's own package and orphan-css-partial its own src. A directory that holds anything
# is refused: nothing is laid over and nothing is removed. Nothing is excluded from the units (units15.sh) and there is no
# .leftover. .ref names the commit. NM15 names the installed packages the ref's own lock file asks for: v11.4.0 needs
# keyframes.js 6.6.1 and @mkbabb/fourier, which the main checkout's do not hold and the 11.4.0 release tree's do (read only). Log: logs/m15/tree.log.
set -euo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; REF="$1"; T="$W/.m15-$2"; L="$H/../logs/m15"; mkdir -p "$L"
[ -d "$T" ] && [ -n "$(ls -A "$T")" ] && { echo "refused: $T holds files; a ref is laid in an empty directory (RU-480)" >&2; exit 2; }
SHA=$(git -C "$W" rev-parse --short "$REF^{commit}"); mkdir -p "$T"; git -C "$W" archive "$SHA" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "${NM15:-/Users/mkbabb/Programming/glass-ui/node_modules}" "$T/node_modules"; echo "$SHA" > "$T/.ref"
CLEAN_REF="$SHA" python3 -I "$H/pm/clean.py" "$T" | tee -a "$L/tree.log"
rc=0; if [ "${3:-}" != nodist ]; then (cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- npm run build >> "$L/lay-$2.log" 2>&1) || rc=$?; fi
echo "$(date '+%F %T') $T laid at $REF ($SHA), dist rc=$rc, $(ls "$T/dist" 2>/dev/null | wc -l | tr -d ' ') entries in dist" | tee -a "$L/tree.log"; exit $rc
