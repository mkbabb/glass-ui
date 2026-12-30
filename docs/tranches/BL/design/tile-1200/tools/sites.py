#!/usr/bin/env python3
"""sites.py: prints every file and line SITES.md names with the text there at its ref, for reading against the letter."""
import pathlib, re, subprocess
L = pathlib.Path(__file__).resolve().parent.parent; P = pathlib.Path("/Users/mkbabb/Programming")
R = {"atlas": ("atlas", "u/o95-r13-latch-atlas"), "sci-report": ("sci-report", "u/school-grades-p3"), "value.js": ("value.js", "val-431"), "keyframes.js": ("keyframes.js", "kf662"), "fourier-analysis": ("fourier-analysis", "f62g"), "gaggle": ("gaggle", "site-r-w6"), "slides": ("slides", "npig"), "the invitation": ("wedding", "refine"), "speedtest": ("speedtest", "glass-10.1"), "parkway": ("parkway", "npig/v3"), "Home Assistant": ("hassio-config", "apx/regain-w13")}
def files(r, ref): return subprocess.run(["git", "-C", P / r, "ls-tree", "-r", "--name-only", ref], capture_output=True, text=True).stdout.split("\n")
for part in re.split(r"^## ", (L / "SITES.md").read_text(), flags=re.M)[1:]:
    site, body = part.split("\n", 1); r, ref = R[site]; names = files(r, ref)
    for path, line in re.findall(r"`([\w@./-]+\.\w+):(\d+)`", body):
        hit = [n for n in names if n == path] or [n for n in names if n.endswith("/" + path)]
        text = subprocess.run(["git", "-C", P / r, "show", f"{ref}:{hit[0]}"], capture_output=True, text=True).stdout.split("\n")[int(line) - 1].strip() if hit else "NO FILE"
        print(f"{site} | {path}:{line}{'' if len(hit) == 1 else f' ({len(hit)} files)'} | {text[:130]}")
