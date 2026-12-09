#!/usr/bin/env python3
"""summary.py <file...>: each vitest verbose log's pass and fail counts, and its failed cells."""
import re, sys

for p in sys.argv[1:]:
    text = open(p, encoding="utf-8", errors="replace").read()
    m = re.search(r"Tests\s+(.*)", text)
    fails = sorted(set(re.findall(r"^\s*[×✗]\s+(.*?)(?:\s+\d+ms)?$", text, re.M)))
    print(f"{p.rsplit('/', 1)[-1]}: {m.group(1).strip() if m else 'no total'}")
    for f in fails:
        print(f"   red: {f}")
