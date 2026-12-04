#!/bin/bash
# fails3.sh <log>...: the failed cells of each run, by title.
for f in "$@"; do
    echo "== $(basename "$f" .log): $(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$f" | tr -s ' ' | tr '\n' ' ')"
    grep -E '^\s+[0-9]+\) \[' "$f" | sed -E 's/^ +[0-9]+\) \[[a-z-]+\] › tests-visual\/[a-z0-9]+\/([a-z0-9-]+)\.spec\.ts:[0-9:]+ › /  \1: /' | sort -u
done
