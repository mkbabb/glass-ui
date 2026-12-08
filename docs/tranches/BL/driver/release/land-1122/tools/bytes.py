"""bytes.py <ref package dir> <head package dir>: glass's packed bytes, head against ref, unpacked.

The package's whole unpacked size; every script's size before and after gzip (level 9) in all;
`dist/dock.js` and the chunks it imports, paired by their stem (the name before the hash); the
dock's stylesheets. Run with `python3 -I`.
"""

import gzip
import re
import sys
from pathlib import Path


def sizes(path: Path) -> tuple[int, int]:
    data = path.read_bytes()
    return len(data), len(gzip.compress(data, compresslevel=9, mtime=0))


def tree(root: Path) -> dict[str, Path]:
    return {str(p.relative_to(root)): p for p in root.rglob("*") if p.is_file()}


def stem(name: str) -> str:
    return re.sub(r"-[A-Za-z0-9_-]{8}(\.js)$", r"\1", name)


def imports(dist: Path) -> dict[str, Path]:
    text = (dist / "dock.js").read_text()
    names = sorted(set(re.findall(r"""from\s*["']\./([^"']+\.js)["']""", text)))
    return {stem(n): dist / n for n in names}


ref, head = Path(sys.argv[1]), Path(sys.argv[2])
a, b = tree(ref), tree(head)
total = lambda t: sum(p.stat().st_size for p in t.values())
print(f"unpacked: {total(a):,} -> {total(b):,} ({total(b) - total(a):+,})")
js = lambda t: [sizes(p) for k, p in t.items() if k.endswith(".js")]
ja, jb = js(a), js(b)
print(
    f"all scripts: raw {sum(r for r, _ in ja):,} -> {sum(r for r, _ in jb):,} ({sum(r for r, _ in jb) - sum(r for r, _ in ja):+,}), "
    f"gzip {sum(g for _, g in ja):,} -> {sum(g for _, g in jb):,} ({sum(g for _, g in jb) - sum(g for _, g in ja):+,})"
)
rows = [("dock.js", ref / "dist/dock.js", head / "dist/dock.js")]
ia, ib = imports(ref / "dist"), imports(head / "dist")
for s in sorted(set(ia) | set(ib)):
    rows.append((s, ia.get(s), ib.get(s)))
for name in ("run.css", "touch-floor.css", "capsule.css", "shell.css"):
    hits_a = [p for k, p in a.items() if k.endswith("/" + name) and "components/dock" in k]
    hits_b = [p for k, p in b.items() if k.endswith("/" + name) and "components/dock" in k]
    rows.append((name, hits_a[0] if hits_a else None, hits_b[0] if hits_b else None))
dr = dg = 0
for name, pa, pb in rows:
    ra, ga = sizes(pa) if pa else (0, 0)
    rb, gb = sizes(pb) if pb else (0, 0)
    if name.endswith(".js"):
        dr += rb - ra
        dg += gb - ga
    if (ra, ga) != (rb, gb):
        print(f"  {name}: raw {ra:,} -> {rb:,} ({rb - ra:+,}), gzip {ga:,} -> {gb:,} ({gb - ga:+,})")
print(f"the dock's script and its imports: raw {dr:+,}, gzip {dg:+,} ({dg / 1000:+.2f} KB)")
