"""bytes.py <base dist> <cure dist> — gzip -9 bytes of every built JS and CSS file, by
module name with the hash dropped, and the files whose size the cure changes."""
import gzip
import pathlib
import re
import sys


def sizes(root):
    out = {}
    for p in pathlib.Path(root).rglob("*"):
        if p.suffix not in (".js", ".css") or not p.is_file():
            continue
        key = re.sub(r"-[A-Za-z0-9_-]{8}(?=\.(js|css)$)", "", str(p.relative_to(root)))
        out[key] = out.get(key, 0) + len(gzip.compress(p.read_bytes(), 9))
    return out


a, b = sizes(sys.argv[1]), sizes(sys.argv[2])
rows = [(k, a.get(k, 0), b.get(k, 0)) for k in sorted(set(a) | set(b)) if a.get(k, 0) != b.get(k, 0)]
for k, x, y in sorted(rows, key=lambda r: -abs(r[2] - r[1])):
    print(f"{y - x:+6d}  {x:7d} -> {y:7d}  {k}")
js = lambda d: sum(v for k, v in d.items() if k.endswith(".js"))
css = lambda d: sum(v for k, v in d.items() if k.endswith(".css"))
print(f"JS total {js(a)} -> {js(b)} ({js(b) - js(a):+d}); CSS total {css(a)} -> {css(b)} ({css(b) - css(a):+d})")
