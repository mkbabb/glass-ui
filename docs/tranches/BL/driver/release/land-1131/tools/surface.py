#!/usr/bin/env python3
"""surface.py <ref>: the published surface at <ref> against v11.3.0, read from the release
worktree's git (git show and git diff only): the files changed among .published-roster,
any public-surface spec and the index files; the roster's entry count; package.json's
exports and typesVersions, key for key; and the package.json fields that differ."""
import json
import subprocess
import sys

W = "/Users/mkbabb/Programming/.glass-release-1131"
BASE = "v11.3.0"
ref = sys.argv[1]


def git(*a):
    return subprocess.run(["git", "-C", W, *a], check=True, capture_output=True, text=True).stdout


def show(r, p):
    return git("show", f"{r}:{p}")


changed = git("diff", "--name-only", BASE, ref).split()
watched = [p for p in changed if p == ".published-roster" or "public-surface" in p or p.endswith("/index.ts") or p == "index.ts"]
print(f"surface check at {git('rev-parse', '--short', ref).strip()} against {BASE}")
print("files changed since v11.3.0 among the roster, the public-surface spec and the index files:")
for p in watched:
    print("  " + p)
print("(none above = unchanged)")


def roster(r):
    return [ln for ln in show(r, ".published-roster").splitlines() if ln.strip() and not ln.startswith("#")]


ra, rb = roster(BASE), roster(ref)
print(f"roster entries: {len(ra)} -> {len(rb)}, equal: {ra == rb}")
pa, pb = json.loads(show(BASE, "package.json")), json.loads(show(ref, "package.json"))
print(f"exports: {len(pa['exports'])} -> {len(pb['exports'])}, equal: {pa['exports'] == pb['exports']}")
ta, tb = pa.get("typesVersions", {}).get("*", {}), pb.get("typesVersions", {}).get("*", {})
print(f"typesVersions: {len(ta)} -> {len(tb)}, equal: {ta == tb}")
print("package.json fields that differ:", sorted(k for k in set(pa) | set(pb) if pa.get(k) != pb.get(k)))
