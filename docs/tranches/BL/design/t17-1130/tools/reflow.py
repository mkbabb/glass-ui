# reflow.py <file> <first words of a "- **" bullet>: rewraps that CHANGELOG bullet at 88 columns.
import sys, textwrap
p, start = sys.argv[1], sys.argv[2]
lines = open(p).read().split("\n")
i = next(k for k, l in enumerate(lines) if l.startswith("- **" + start))
j = i + 1
while j < len(lines) and lines[j].startswith("  ") and lines[j].strip():
    j += 1
text = " ".join(l.strip() for l in lines[i:j])[2:]
out = textwrap.wrap(text, 86, break_long_words=False, break_on_hyphens=False)
lines[i:j] = ["- " + out[0]] + ["  " + l for l in out[1:]]
open(p, "w").write("\n".join(lines))
