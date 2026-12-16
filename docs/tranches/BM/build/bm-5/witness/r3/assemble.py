"""Writes LANDING.md from round 3's parts and the witness table (python3 -I assemble.py)."""
import subprocess
import sys

R3 = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/witness/r3/"
W = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/witness/"
head, r3, round2, press, finer, f10, stack = open(R3 + "parts.txt").read().split("\n@@\n")
rows = open(R3 + "landing-rows.md").read()
witness = open(R3 + "landing-witness.md").read()
tail = open(R3 + "landing-tail.md").read()
table = subprocess.run(
    [sys.executable, "-I", W + "table.py", W + "results/chromium.json", W + "results/webkit.json"],
    capture_output=True, text=True, check=True,
).stdout.strip()
units = open(R3 + "units.txt").read().strip()
witness = witness.replace("{TABLE}", table).replace("{UNITS}", units)
parts = [head.rstrip() + "\n", r3.rstrip() + "\n", round2.rstrip() + "\n", rows.rstrip() + "\n", witness.rstrip() + "\n",
         press.rstrip() + "\n", finer.rstrip() + "\n", f10.rstrip() + "\n", stack.rstrip() + "\n", tail.rstrip() + "\n"]
open("/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/LANDING.md", "w").write("\n".join(parts))
print("written")
