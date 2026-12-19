#!/usr/bin/env bash
# seat.sh <cmd...>: run one of this seat's heavy runs at a time. Chromium takes it before the
# guard, WebKit inside it once the machine's WebKit lock is held, so the two never overlap.
# WebKit goes first: while a run that holds the WebKit lock waits here (it carries
# SEAT_FIRST=1), no other run of this seat starts, so the machine's lock is never held idle
# behind a queue of this seat's own.
set -uo pipefail
K=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/.seat
first=$K.first
mine=0
if [ "${SEAT_FIRST:-0}" = 1 ]; then echo $$ > "$first"; mine=1; fi
held() { local p; p=$(cat "$first" 2>/dev/null || true); [ -n "$p" ] && kill -0 "$p" 2>/dev/null; }
while :; do
  if [ $mine = 1 ] || ! held; then
    mkdir "$K" 2>/dev/null && break
    p=$(cat "$K/pid" 2>/dev/null || true)
    [ -n "$p" ] && ! kill -0 "$p" 2>/dev/null && { rm -f "$K/pid"; rmdir "$K" 2>/dev/null; continue; }
  fi
  sleep 1
done
echo $$ > "$K/pid"
trap 'rm -f "$K/pid"; rmdir "$K" 2>/dev/null; [ $mine = 1 ] && rm -f "$first"' EXIT
"$@"
