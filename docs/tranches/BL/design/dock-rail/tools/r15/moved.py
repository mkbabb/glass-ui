#!/usr/bin/env python3
# moved.py (round 15) <base-commit> <r12.patch> <row.patch> <file>...: every hunk of <file> that moved between round 12's
# GM-12 (r12/cure.patch, 5d289cf5) and this round's (<row.patch>, rows/GM-12.patch), each applied to the file as
# release/11.2.0 has it at <base-commit> (read with git show from the release checkout, applied in the scratchpad), by
# its line in this round's file and the line of <row.patch> that carries it; its first changed line.
import os, re, shutil, subprocess, sys, tempfile
base, r12, row, *files = sys.argv[1:]
REL = "/Users/mkbabb/Programming/.glass-release-1120"
rows = open(row).read().split("\n")
def patch_map(path):
    out, cur, n = {}, None, None
    for i, line in enumerate(rows, 1):
        if line.startswith("diff --git"):
            cur = line.split(" b/")[-1]; n = None; continue
        if cur != path: continue
        m = re.match(r"@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@", line)
        if m: n = int(m.group(1)); continue
        if n is None or line.startswith(("---", "+++")): continue
        if line.startswith("+") or line.startswith(" "):
            out[n] = i; n += 1
    return out
def applied(patch, path, tmp):
    d = tempfile.mkdtemp(dir=tmp)
    os.makedirs(os.path.join(d, os.path.dirname(path)), exist_ok=True)
    src = subprocess.run(["git", "-C", REL, "show", f"{base}:{path}"], capture_output=True, text=True, check=True).stdout
    open(os.path.join(d, path), "w").write(src)
    subprocess.run(["git", "apply", f"--include={path}", os.path.abspath(patch)], cwd=d, check=True)
    return os.path.join(d, path)
tmp = tempfile.mkdtemp(dir="/private/tmp/claude-504/s/988127592248/scratchpad")
try:
    for path in files:
        old, new = applied(r12, path, tmp), applied(row, path, tmp)
        d = subprocess.run(["git", "diff", "--no-index", "-U0", old, new], capture_output=True, text=True).stdout
        pm = patch_map(path)
        print(f"== {path}")
        hunk = None
        for line in d.split("\n"):
            m = re.match(r"@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@", line)
            if m:
                if hunk: print(hunk)
                a, b = int(m.group(3)), int(m.group(4) or 1)
                span = (a, a + b - 1) if b else (a, a)
                pl = [pm.get(x) for x in range(span[0], span[1] + 1) if pm.get(x)]
                hunk = f"  src {span[0]}-{span[1]} (r12 {m.group(1)},{m.group(2) or 1}) patch {min(pl) if pl else '-'}-{max(pl) if pl else '-'}:"
                first = True; continue
            if hunk and line[:1] in "+-" and not line.startswith(("+++", "---")) and first:
                hunk += " " + line[:110].strip(); first = False
        if hunk: print(hunk)
finally:
    shutil.rmtree(tmp)
