#!/usr/bin/env python3
# am-rows.py <lane>: one lane's rows (BL/design/<lane>/rows/) onto the scratch tree's `land`
# by `git am`, in order, each as Mike Babb with the subject in tools/rows/subjects.tsv (a row
# already in mbox form keeps its own message, "-"). A row that does not apply is tried again
# with --3way; the outcome of each goes to readings/am-rows.log. A second argument starts at
# the row whose file name begins with it.
import subprocess, sys, os, time, pathlib, email.utils
L = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2")
D = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design")
T = L / "trees/t"
lane = sys.argv[1]
subj = dict(l.rstrip("\n").split("\t", 1) for l in open(L / "tools/rows/subjects.tsv") if l.strip())
def git(*a, check=True, **k):
    return subprocess.run(["git", "-C", str(T), *a], check=check, capture_output=True, text=True, **k)
assert git("rev-parse", "--show-toplevel").stdout.strip() == str(T)
assert git("branch", "--show-current").stdout.strip() == "land"
out = L / "trees/am-rows"; out.mkdir(exist_ok=True)
for old in out.glob("*.patch"):
    old.unlink()
log = open(L / "readings/am-rows.log", "a")
start = sys.argv[2] if len(sys.argv) > 2 else ""
for p in sorted((D / lane / "rows").glob("*.patch")):
    if p.name < start:
        continue
    key = f"{lane}/rows/{p.name}"
    text = p.read_text()
    s = subj[key]
    if s == "-":
        lines = text.split("\n")
        lines = [("From: Mike Babb <mike7400@gmail.com>" if l.startswith("From: ") else l) for l in lines]
        mbox = "\n".join(lines)
    else:
        diff = text[text.index("diff --git"):]
        mbox = (f"From 0000000000000000000000000000000000000000 Mon Sep 17 00:00:00 2001\n"
                f"From: Mike Babb <mike7400@gmail.com>\nDate: {email.utils.formatdate(localtime=True)}\n"
                f"Subject: [PATCH] {s}\n\n---\n{diff}")
    f = out / p.name; f.write_text(mbox)
    r = git("am", "-q", "--keep-cr", str(f), check=False)
    how = "clean"
    if r.returncode:
        git("am", "--abort", check=False)
        r = git("am", "-q", "--keep-cr", "--3way", str(f), check=False)
        how = "3way" if r.returncode == 0 else "FAILED: " + (r.stderr or r.stdout).strip().replace("\n", " | ")[:400]
        if r.returncode:
            git("am", "--abort", check=False)
    head = git("log", "-1", "--format=%h %s").stdout.strip()
    line = f"{time.strftime('%F %T')}\t{key}\t{how}\t{head}"
    print(line); log.write(line + "\n"); log.flush()
    if r.returncode:
        sys.exit(1)
    f.unlink()
out.rmdir()
