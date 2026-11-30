"""fill-k8.py <marker ...>: puts summarize-k8.py's tables into ROOT.md's eighth round, in
place of each `@@T:<marker>@@` line (the section's own heading lines dropped)."""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "ROOT.md")
s = open(ROOT).read()
for name in sys.argv[1:]:
    out = subprocess.run([sys.executable, "-I", os.path.join(HERE, "summarize-k8.py"), name], capture_output=True, text=True, check=True).stdout
    lines = []
    for l in out.splitlines():
        if l.startswith("### exits by cell, "):
            eng = l.rsplit(", ", 1)[1]
            lines += ([""] if lines else []) + [{"chromium": "Chromium:", "webkit": "WebKit:"}[eng], ""]
        elif l.startswith("|"):
            lines.append(l)
    table = "\n".join(lines).strip()
    mark = f"@@T:{name}@@"
    assert s.count(mark) == 1, mark
    s = s.replace(mark, table)
open(ROOT, "w").write(s)
