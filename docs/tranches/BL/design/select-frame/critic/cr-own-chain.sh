#!/bin/bash
cd "$(dirname "$0")"
node drive.mjs critic-1150 chromium --only=own > own-critic-1150-chromium.log 2>&1
node drive.mjs base-1150 chromium --only=own > own-base-1150-chromium.log 2>&1
