#!/usr/bin/env python3
"""changelog.py <CHANGELOG.md> <entry.md>: puts the entry first under the `### Documentation`
heading of the newest section (the first `## `), followed by one blank line, as LANDING
says the release places it. Fails if the newest section has no such heading or already
holds the entry."""
import sys

path, entry_path = sys.argv[1], sys.argv[2]
text = open(path).read()
entry = open(entry_path).read().rstrip("\n") + "\n"
start = text.index("\n## ")
end = text.find("\n## ", start + 4)
section = text[start:end]
if entry.splitlines()[0] in section:
    sys.exit("the newest section already holds the entry")
head = "\n### Documentation\n\n"
at = section.index(head) + len(head)
section = section[:at] + entry + "\n" + section[at:]
open(path, "w").write(text[:start] + section + text[end:])
print("placed under", text[start + 1 : text.index("\n", start + 1)], "### Documentation")
