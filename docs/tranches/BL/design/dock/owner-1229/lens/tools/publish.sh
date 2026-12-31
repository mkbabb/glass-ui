#!/bin/bash
# publish.sh : the finished build to ready/, complete, put in place by a rename.
cd "$(dirname "$0")/.."; [ -f trees/arm/demo-dist/index.html ] || exit 1
cp -Rc trees/arm/demo-dist "ready.new.$$" && { [ -d ready ] && mv ready "trees/ready.old.$$"; mv "ready.new.$$" ready; }
diff -rq trees/arm/demo-dist ready && echo "ready: $(find ready -type f | wc -l) files, index $(shasum ready/index.html | cut -c1-10) at $(date +%H:%M)"
