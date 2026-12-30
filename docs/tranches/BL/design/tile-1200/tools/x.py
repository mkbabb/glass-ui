"""x.py: exact replacements, each old text found once; used as `from x import sub`"""
def sub(path, *pairs):
    s = open(path).read()
    for a, b in pairs:
        if s.count(a) != 1: raise SystemExit(f"{path}: {s.count(a)} of {a[:90]!r}")
        s = s.replace(a, b)
    open(path, "w").write(s)
