#!/usr/bin/env python3
"""changelog.py <CHANGELOG.md> <entry.md>: puts the entry, a whole `## 11.3.1` section, first,
above the newest section, followed by one blank line. Fails if it is already there."""
import sys

path, entry_path = sys.argv[1], sys.argv[2]
text = open(path).read()
entry = open(entry_path).read().rstrip("\n") + "\n"
if entry.splitlines()[0] in text:
    sys.exit("the changelog already holds the section")
start = text.index("\n## ") + 1
open(path, "w").write(text[:start] + entry + "\n" + text[start:])
print("placed above", text[start : text.index("\n", start)])
