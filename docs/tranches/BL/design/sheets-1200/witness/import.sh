#!/bin/bash
# import.sh <commit> <branch>: takes a commit of release/12.0.0, without docs/, into the tree's git as a branch. Lays down no files.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"
git -C /Users/mkbabb/Programming/.glass-release-1200 archive --format=tar "$1" -- . ':(exclude)docs' | python3 -c '
import sys, tarfile
commit, branch = sys.argv[1:]; out = sys.stdout.buffer; w = lambda s: out.write(s.encode())
msg = f"release/12.0.0 at {commit} without docs".encode()
w(f"commit refs/heads/{branch}\ncommitter lane <lane@local> now\ndata {len(msg)}\n"); out.write(msg + b"\ndeleteall\n")
def put(path, mode, data): w(f"M {mode} inline {path}\ndata {len(data)}\n"); out.write(data + b"\n")
t = tarfile.open(fileobj=sys.stdin.buffer, mode="r|")
for m in t:
    if m.isfile(): put(m.name, "100755" if m.mode & 0o100 else "100644", t.extractfile(m).read())
    elif m.issym(): put(m.name, "120000", m.linkname.encode())
put("node_modules", "120000", b"/Users/mkbabb/Programming/.glass-release-1140/node_modules")
' "$1" "$2" | git -C "$S/trees/w" fast-import --quiet --force --date-format=now
git -C "$S/trees/w" log --oneline -1 "$2"
