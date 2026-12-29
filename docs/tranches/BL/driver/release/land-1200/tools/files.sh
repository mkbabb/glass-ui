#!/bin/bash
# files.sh <label> <base commit>: the unit files a lane touched or whose source it touched, and every styles and gates file, in one run.
source "$(dirname "$0")/env.sh"; cd "$T"
F=$( { git diff --name-only --diff-filter=AMR "$2" -- 'tests/*.test.ts' 'tests/*.spec.ts'; git ls-files 'tests/styles/*.test.ts' 'tests/gates/*.test.ts' 'tests/*.spec.ts' 'tests/design/*.test.ts' 'tests/demo/*.test.ts'; git diff --name-only --diff-filter=AMR "$2" -- 'src/components/*' | sed -E 's|src/components/(_shared/)?([^/]*)/.*|\2|' | sort -u | while read -r c; do git ls-files "tests/components/$c*" "tests/components/*/$c*" "tests/components/$c/*" "tests/components/_shared/$c*"; done; } | grep -E '\.(test|spec)\.ts$' | grep -v browser | sort -u)
echo "$F" | wc -l; "$GD" --timeout 20 -- npx vitest run --maxWorkers=2 --reporter=dot $F > "$L/readings/$1-files.log" 2>&1 || true
grep -E "^ *(FAIL|Test Files|Tests)|^ FAIL" "$L/readings/$1-files.log" | sort -u | cut -c1-260
