#!/bin/bash
# The patches, from the trees: base to cure, and cure to short.
cd "$(dirname "$0")/../trees"
make() { # from to out
  : > "$3"
  for f in CHANGELOG.md src tests; do git diff --no-index --no-prefix "$1/$f" "$2/$f"; done | sed -E "s#(^| |a/|b/)($1|$2)/#\1@@/#g" | sed -E -e 's#^diff --git @@/([^ ]+) @@/#diff --git a/\1 b/#' -e 's#^--- @@/#--- a/#' -e 's#^\+\+\+ @@/#+++ b/#' >> "$3"
}
for v in 1150 1200; do make base-$v cure-$v ../frame-$v.patch; make cure-$v short-$v ../short-list-$v.patch; done
for v in 1150 1200; do
  R=/Users/mkbabb/Programming/.glass-release-$v
  git -C $R apply --check --whitespace=error-all $PWD/../frame-$v.patch; echo "frame-$v on $(git -C $R rev-parse --short HEAD): exit $?"
  cat ../frame-$v.patch ../short-list-$v.patch > /dev/null
done
