#!/usr/bin/env bash
# pubs16.sh: the six published specs of round 1 over round 2's source, one after another.
cd "$(dirname "$0")" || exit 9
for x in "release-10-1-3 playwright.config.ts" "release-11-0-1 release-11-0-1.config.ts" "release-10-1-5 playwright.config.ts" "release-11-0-2 release-11-0-2.config.ts" ${ALL:+"ro-loop ro-loop.config.ts" "release-10-1-2 playwright.config.ts"}; do
  read -r s c <<< "$x"; bash pub16.sh "${TAG:-r2}-$s" "$c" chromium-headless-new,coarse-touch "$s.spec.ts"
done
