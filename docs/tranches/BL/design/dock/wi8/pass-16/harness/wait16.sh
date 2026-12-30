#!/usr/bin/env bash
# wait16.sh: returns when the guard's disk flag is down; it looks once a minute and starts nothing itself.
while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 60; done
