#!/usr/bin/env bash
# r5.sh — the menus tapped where they stood while they leave, in WebKit: closed by Escape
# on v11.1.1 and the cure, and closed by a tap above on the joint trees (a tap above closes
# a menu in WebKit only with phone-scroll's answer to the tap's click). One WebKit hold.
set -uo pipefail
cd "$(dirname "$0")"
STATUS=0
for tree in base cure; do
  ./rerun.sh ../trees/$tree 5585 webkit $tree over over-esc logs/$tree-webkit-over.jsonl || STATUS=$?
done
for tree in jointbase joint; do
  ./rerun.sh ../trees/$tree 5586 webkit $tree over over-above logs/$tree-webkit-over.jsonl || STATUS=$?
done
exit $STATUS
