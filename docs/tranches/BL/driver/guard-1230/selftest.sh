#!/bin/bash
# Proves guarded.next in scratch homes, never in ~/.claude/guard. About 70 s.
#   ~/.claude/guard/guarded --light --timeout 5 -- ./selftest.sh
# With names, only those cases: ./selftest.sh order mixed
cd "$(dirname "$0")" && exec python3 selftest.py "$@"
