#!/bin/bash
# Round 2: the wrapped cells on 11.5.0, and the pictures.
cd "$(dirname "$0")"; R=../readings
node short.mjs base-1150 --wrap --shots > $R/r2-wrap-base-1150.log 2>&1
node short.mjs short-1150 --wrap --shots > $R/r2-wrap-short-1150.log 2>&1
node r2-pictures.mjs > $R/r2-pictures.log 2>&1
