#!/usr/bin/env bash
# setup-sr.sh: trees/sr, the sheet rows' base and cure tree. release/11.2.0 at d515ec44b (the
# merge of 11.1.4 has not landed), repin-leave's landing.patch, then the phone-register lane's
# cure.patch as it stands (round 4), each committed. The rows are built on top.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"
mktree sr d515ec44b
for p in "$BL/design/repin-leave/landing.patch" "$BL/design/phone-register/cure.patch"; do
    echo "$(shasum -a 256 "$p")"
    t "$P" apply --check "$p"; t "$P" apply "$p"; t "$P" add -A
    t "$P" commit -q -m "$(basename "$(dirname "$p")")/$(basename "$p")"
done
t "$P" log --oneline
