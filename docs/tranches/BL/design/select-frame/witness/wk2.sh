#!/bin/bash
cd "$(dirname "$0")"; node frame.mjs cure-1150 webkit "--only=first chosen" > ../readings/wk-cure-1150-first.log 2>&1; date > ../readings/wk2.done
