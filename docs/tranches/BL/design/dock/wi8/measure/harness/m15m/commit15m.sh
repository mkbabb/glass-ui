#!/usr/bin/env bash
# commit15m.sh <message>: MEASURE-15 part M. Stages this part's files by explicit path (names or folders of m15m, m15p and m15/m15m-*,
# the readers' own logs of this build, the edited harness files), never the queue's spool, and commits them.
cd "$(cd "$(dirname "$0")" && git rev-parse --show-toplevel)" || exit 2; M=docs/tranches/BL/design/dock/wi8/measure
{ git status --short -uall -- $M | grep '^??' | cut -c4- | tr -d '"' | grep -E '/[^/]*m15[mp]|/rows/m15m|/logs/m15m/|/harness/m15m/|inv12shot' | grep -vE '/q/|__pycache__|\.part$|\.part\.cmd|\.lock$|wk\.want'
  printf '%s\n' $M/harness/m15/labels15.py $M/harness/m15m/q15mm.py $M/harness/m15m/strips15mm.py $M/harness/m15m/drafts15m.py $M/logs/m10-load.log $M/logs/m13m/habuild.log $M/logs/m15/build.log $M/logs/m15/tree.log; } | sort -u > /tmp/m15m-paths
git add --pathspec-from-file=/tmp/m15m-paths && git commit -q -m "$1" && git log --oneline -1 && git show --stat HEAD | tail -1
