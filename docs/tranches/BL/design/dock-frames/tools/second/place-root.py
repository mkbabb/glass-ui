# place-root.py <section.md> KEY=file ...: puts this round's section into ROOT.md, before
# "## Files", with each KEY line replaced by its file, replacing an earlier copy of it.
import sys
sec = open(sys.argv[1]).read()
for pair in sys.argv[2:]:
    key, path = pair.split("=", 1)
    sec = sec.replace(key + "\n", open(path).read())
root = open("ROOT.md").read()
head = "## Second challenge, round 1 (2026-11-28)"
if head in root:
    a = root.index(head); b = root.index("## Files", a)
    root = root[:a] + root[b:]
i = root.index("## Files")
root = root[:i] + sec.rstrip("\n") + "\n\n" + root[i:]
open("ROOT.md", "w").write(root)
