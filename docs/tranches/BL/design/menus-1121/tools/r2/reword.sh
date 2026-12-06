#!/usr/bin/env bash
# reword.sh: run by `git rebase --exec` in a cure tree. Sets the lane's author on each commit and
# gives 113, 118 and 247 the subjects round 2 read.
set -euo pipefail
s=$(git log -1 --format=%s)
case "$s" in
  "113:"*) m="113: a liquid reveal runs on its row's settle clock, and a plate on screen leaves before it blooms from a trigger" ;;
  "118:"*) m="118: a focus handed back to the Tooltip's trigger after a pointer or touch close leaves the tooltip shut" ;;
  "247:"*) m="247: a tooltip stands above a popover, a Dialog and a toast; the double click that opens a confirm leaves it open" ;;
  *) m="" ;;
esac
if [ -n "$m" ]; then git commit -q --amend --reset-author -m "$m"; else git commit -q --amend --reset-author --no-edit; fi
