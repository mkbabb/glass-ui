#!/bin/bash
cd "$(dirname "$0")"; R=../readings
node frame.mjs cure-1150 webkit --shots > $R/wk-cure-1150.log 2>&1
node frame.mjs base-1150 webkit --shots > $R/wk-base-1150.log 2>&1
date > $R/wk.done
