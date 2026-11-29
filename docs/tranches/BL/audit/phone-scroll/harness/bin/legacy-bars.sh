#!/usr/bin/env bash
# legacy-bars.sh: starts the browser at $LEGACY_BARS_EXE with Cocoa's
# `-AppleShowScrollBars Always` in its argument domain, so that process draws classic
# scroll bars, as a Mac set to always show them does, without writing any setting to disk.
# dbg-bar.mjs and witness-r6.mjs pass it as Playwright's executablePath.
exec "$LEGACY_BARS_EXE" "$@" -AppleShowScrollBars Always
