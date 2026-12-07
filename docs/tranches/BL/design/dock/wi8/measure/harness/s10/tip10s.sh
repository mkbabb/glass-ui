#!/usr/bin/env bash
# tip10s.sh <ref> <tag>: the tenth pass's source seat. .m10-tip at <ref> (m10/tree10.sh pages), dist-m10 rebuilt with the
# tenth page (m10/buildtip10.sh, guarded), and the preview on 5591 restarted on the new build (m10/serve10.sh prev). Each
# S item's cells then read 5591. Log lines in logs/s10-q.log.
set -u; cd "$(dirname "$0")/.."; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
REF="$1"; TAG="$2"; export CLEAN_REF="$REF"
bash m10/serve10.sh prev stop > /dev/null 2>&1
bash m10/tree10.sh "$REF" "$W/.m10-tip" pages > "../logs/s10-tree-$TAG.txt" 2>&1 || { echo "tree10 rc=$?"; exit 2; }
bash m10/buildtip10.sh "s10-$TAG"; rc=$?
echo "$(date '+%F %T') tip10s $TAG at $REF build rc=$rc" >> ../logs/s10-q.log
[ $rc = 0 ] || { echo "build rc=$rc"; exit $rc; }
bash m10/serve10.sh prev start
