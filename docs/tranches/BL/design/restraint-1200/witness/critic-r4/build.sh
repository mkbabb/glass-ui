#!/bin/bash
set -e
W=$(cd $(dirname $0) && pwd); T=$W/../../trees/c4; test -d $T/.git
git -C $T checkout -q ahead; node $W/build.mjs $T ahead
git -C $T checkout -q work; node $W/build.mjs $T cure
