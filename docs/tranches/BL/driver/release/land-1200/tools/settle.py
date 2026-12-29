"""settle.py: the helpers each lane's resolution uses. fix(file, pick, ...) takes one pick a conflict, in order; a pick is given the
two sides, ours (the branch) and theirs (the lane), and the base between them."""
import pathlib, re, subprocess, sys
T = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1200/trees/t")
C = re.compile(r"^<<<<<<< [^\n]*\n(.*?)^\|\|\|\|\|\|\|[^\n]*\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n", re.S | re.M)
ours = lambda o, b, t: o
theirs = lambda o, b, t: t
both = lambda o, b, t: o + t
rboth = lambda o, b, t: t + o
none = lambda o, b, t: ""
lit = lambda s: (lambda o, b, t: s)
def sub(side, *pairs):
    def pick(o, b, t):
        s = side(o, b, t)
        for a, c in pairs:
            assert a in s, (a, s[:300]); s = s.replace(a, c)
        return s
    return pick
def fix(f, *picks):
    p = T / f; s = p.read_text(); n = len(C.findall(s))
    if len(picks) == 1 and n > 1: picks = picks * n
    assert n == len(picks), (f, n, len(picks)); it = iter(picks)
    s = C.sub(lambda m: next(it)(m[1], m[2], m[3]), s); assert not re.search(r"^(<<<<<<<|>>>>>>>)", s, re.M), f; p.write_text(s); print("settled", f, n)
def edit(f, *pairs):
    p = T / f; s = p.read_text()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:120]); s = s.replace(a, b)
    p.write_text(s)
def show(rev, f): return subprocess.run(["git", "-C", str(T), "show", f"{rev}:{f}"], capture_output=True, text=True, check=True).stdout
def left():
    r = subprocess.run(["git", "-C", str(T), "grep", "-lE", r"^(<<<<<<< |>>>>>>> |\|\|\|\|\|\|\| )"], capture_output=True, text=True).stdout.split()
    print("markers left in:", r or "none")
D = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design")
def section(name, body, next_head="\n## 11.5.0"):
    """Appends a lane's `###` sections at the end of the file's 12.0.0 section."""
    p = T / name; s = p.read_text(); i = s.index("## 12.0.0"); j = s.index(next_head, i)
    p.write_text(s[:j].rstrip() + "\n\n" + body.strip() + "\n" + s[j:])
def lane(name, l, *pairs):
    s = (D / f"{l}-1200/{name}-12.0.0.md").read_text(); s = "### " + s.split("\n### ", 1)[1]
    for a, b in pairs:
        assert a in s, a; s = s.replace(a, b)
    section(f"{name}.md", s)
def payload(b, n):
    """The bounds with the lane's change on the branch's, until the last stage sets them all."""
    import json
    B, O, N = (json.loads(show(r, "scripts/data/payload.json")) for r in (b, "HEAD", n))
    def go(b, o, n):
        if isinstance(o, dict): return {k: go(b.get(k), v, n.get(k)) for k, v in {**o, **{k: v for k, v in n.items() if k not in b}}.items() if k in n or k not in b}
        return o + n - b if all(isinstance(x, int) for x in (b, o, n)) else (o if n == b or n is None else n)
    (T / "scripts/data/payload.json").write_text(json.dumps(go(B, O, N), indent=4) + "\n")
def docs(patch): subprocess.run(["git", "-C", str(T), "apply", "--include=docs/*", str(D / patch)], check=True)
