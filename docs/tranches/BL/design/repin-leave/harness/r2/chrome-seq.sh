#!/usr/bin/env bash
# chrome-seq.sh: the three Chromium runs in turn, each its own guarded run.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
$G --timeout 30 -- ./r-chrome.sh base > logs/seq-base.out 2>&1; echo "base exit $?"
$G --timeout 40 -- ./r-chrome.sh cure > logs/seq-cure.out 2>&1; echo "cure exit $?"
$G --timeout 40 -- ./r-chrome-lf.sh > logs/seq-lf.out 2>&1; echo "lf exit $?"
