#!/bin/bash
cd "$(dirname "$0")/.."; export GPU=1; { echo "before:"; DIST=$PWD/trees/dist-g node tools/stage.mjs light; echo "after:"; DIST=$PWD/trees/dist-$1 node tools/stage.mjs light; } > gates/stage.log 2>&1
