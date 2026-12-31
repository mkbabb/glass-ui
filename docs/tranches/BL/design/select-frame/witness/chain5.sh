#!/bin/bash
cd "$(dirname "$0")"; R=../readings
node frame.mjs cure-1150 --only=edge > $R/edge-cure-1150.log 2>&1
node frame.mjs cure-1200 --only=edge > $R/edge-cure-1200.log 2>&1
