#!/bin/bash
# While driver/HOLD exists, glass's own runs in its own line (--exclusive glass) that have not started stand still (SIGSTOP), so none begins
# during another session's window. A run with a child is running and is left alone; so is every --light run and
# every other repository's. All go on when HOLD goes, when this script ends, or after 90 minutes.
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=/Users/mkbabb/.claude/guard/guarded; held=" "
go(){ for p in $held; do kill -CONT "$p" 2>/dev/null; done; echo "$(date +%T) went on:$held"; }
trap go EXIT; trap 'exit 1' INT TERM HUP
for i in $(seq 1 540); do
  [ -e $B/driver/HOLD ] || exit 0
  while read -r p c; do
    case "$held" in *" $p "*) continue;; esac
    case "$c" in *Python*" $G "*) ;; *) continue;; esac
    # Only a run that waits in glass's own line: a frozen run in a shared line (webkit, the pools) would keep
    # another session's runs out (2026-12-31 08:46: it kept the house from WebKit for two minutes).
    case "${c%% -- *}" in *--light*) continue;; *"--exclusive glass"*) ;; *) continue;; esac
    d=$(lsof -a -p "$p" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')
    case "$d" in /Users/mkbabb/Programming/glass-ui*|/Users/mkbabb/Programming/.glass-*) ;; *) continue;; esac
    pgrep -P "$p" >/dev/null && { [ $i = 1 ] && echo "running, left alone: $p ${c#*guarded }" | cut -c1-140; continue; }
    kill -STOP "$p" && held="$held$p " && echo "$(date +%T) holds $p ${c#*guarded }" | cut -c1-140
  done < <(ps -Ao pid=,command= | grep -F "$G" | grep -v grep)
  sleep 10
done
