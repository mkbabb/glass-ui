#!/bin/bash
cd "$(dirname "$0")"
for b in critic-1150 base-1150; do node drive.mjs $b webkit --only=own --shots > own-$b-webkit.log 2>&1; done
