#!/bin/bash
cd "$(dirname "$0")/.."
node witness/build.mjs critic-1150 base-1150 2>&1 | tail -4; node witness/build.mjs crit-1200 2>&1|tail -2
