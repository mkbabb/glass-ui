#!/bin/bash
# canon-check.sh <commit> <empty dir>: rows/docs-canon.patch applies to that commit's docs
set -e; git -C /Users/mkbabb/Programming/glass-ui archive "$1" docs/canon/glass-system.md docs/tranches/BJ/waves/BAND-FEEDBACK-MOTION.md | tar -x -C "$2"; cd "$2"; git init -q; git add -A; git apply --check /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200/rows/docs-canon.patch; echo "docs-canon applies to $1"
