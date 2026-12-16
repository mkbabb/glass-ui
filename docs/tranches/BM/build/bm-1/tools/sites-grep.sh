#!/usr/bin/env bash
# Greps each consumer at its live ref (read-only, `git grep` on the ref) for what BM-1 touches.
# Usage: sites-grep.sh  -> work/sites/<repo>.txt
set -u
OUT=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1/work/sites
P='DarkModeToggle|dark-mode-toggle|useGlobalDark|toggleDark|onFlipSettled|installDarkModeSync|setDisableTransitions|disable-transitions|disableTransitions|startViewTransition|view-transition-name|viewTransitionName|::view-transition|active-view-transition|--toggle-tone|toggle-sun|toggle-circle|data-glyph-mark|data-glass-theme-turn|no-transition'
for spec in "atlas:u/lv-atlas" "sci-report:origin/master" "gaggle:origin/master" "value.js:origin/master" "fourier-analysis:origin/master" "keyframes.js:origin/master" "daraksha:origin/master" "hassio-config:origin/master" "wedding:refine" "wedding:extras-1214"; do
  r=${spec%%:*}; ref=${spec#*:}
  f="$OUT/${r}@${ref//\//_}.txt"
  git -C "$HOME/Programming/$r" grep -n -I -E "$P" "$ref" -- ':!*.lock' ':!*package-lock.json' ':!**/docs/**' ':!**/node_modules/**' ':!**/dist/**' ':!**/*.md' ':!**/evidence/**' ':!**/*.json' > "$f" 2>/dev/null
  echo "$r@$ref $(wc -l < "$f")"
done
