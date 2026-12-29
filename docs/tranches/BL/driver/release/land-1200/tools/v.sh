#!/bin/bash
# v.sh <files>: those unit files, light, with the first lines of each failure.
source "$(dirname "$0")/env.sh"; cd "$T"; "$GD" --light --timeout 10 -- npx vitest run --maxWorkers=2 --reporter=dot "$@" > "$L/trees/x/v.log" 2>&1 || true; grep -E "FAIL|Error:|^ *(Test Files|Tests) |^[+-] " "$L/trees/x/v.log" | cut -c1-240 | head -${N:-40}
