#!/bin/bash
cd "$(dirname "$0")"; node frame.mjs cure-1150 webkit > ../readings/wk-cure-1150.log 2>&1; date > ../readings/wk4.done
