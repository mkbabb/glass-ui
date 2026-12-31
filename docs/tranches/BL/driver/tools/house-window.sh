#!/bin/bash
# house-window.sh <HH:MM>: from two minutes before that time driver/HOLD stands, and glass's guarded heavy or browser
# runs that still wait (no child yet) are ended, so none starts in the house's window. Never frozen: a stopped waiter
# can be handed the lock. Running ones finish; --light runs and other repositories' are not touched.
# It ends when HOLD is removed, or 90 minutes after the hold went on (HOLD is left for a person to lift).
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=/Users/mkbabb/.claude/guard/guarded
t=$(date -j -f '%Y-%m-%d %H:%M:%S' "$(date +%F) $1:00" +%s) || exit 1; w=$((t - 120 - $(date +%s))); [ $w -gt 0 ] && sleep $w
echo "$(date '+%F %H:%M') house window from $1: start no heavy or browser run until this file is gone" > $B/driver/HOLD; echo "$(date +%T) HOLD on"
for i in $(seq 1 270); do
  [ -e $B/driver/HOLD ] || { echo "$(date +%T) HOLD lifted"; exit 0; }
  while read -r p c; do
    case "$c" in *Python*" $G "*) ;; *) continue;; esac
    case "${c%% -- *}" in *--light*) continue;; esac
    d=$(lsof -a -p "$p" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')
    case "$d" in /Users/mkbabb/Programming/glass-ui|/Users/mkbabb/Programming/glass-ui/*|/Users/mkbabb/Programming/.glass-release-*) ;; *) continue;; esac
    pgrep -P "$p" >/dev/null || { kill -TERM "$p" && echo "$(date +%T) ended a waiting run: ${c#*guarded }" | cut -c1-150; }
  done < <(ps -Ao pid=,command= | grep -F "$G" | grep -v grep)
  sleep 20
done; echo "$(date +%T) 90 minutes; HOLD still stands"
