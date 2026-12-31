#!/bin/bash
cd "$(dirname "$0")/.."; export GPU=1; { for s in light dark; do DIST=$PWD/trees/mix/demo-dist node tools/menu.mjs $s; done; } > gates/menu-1150.log 2>&1
