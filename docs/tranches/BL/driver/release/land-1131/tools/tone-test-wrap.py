#!/usr/bin/env python3
"""tone-test-wrap.py <release worktree>: rewraps tone-test.py's comment inside 88 columns."""
import pathlib
import sys

p = pathlib.Path(sys.argv[1]) / "tests/components/button/Button.test.ts"
s = p.read_text()
old = """        // The tone's block, its light arm for the words' ink, and under Reduce Motion the
        // words' ink held down on the glass arms, dark and light.
"""
new = """        // The tone's block, its light arm for the words' ink, and under Reduce Motion
        // the words' ink held down on the glass arms, dark and light.
"""
assert s.count(old) == 1
p.write_text(s.replace(old, new))
print("rewrapped")
