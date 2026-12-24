#!/usr/bin/env python3
# bytes.py: all of dist's stylesheets and scripts, raw, and joined and gzipped as one at level 9.
import gzip, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "trees"
for b in ("base", "cure", "on-lanes"):
    for ext in ("css", "js"):
        data = b"".join(p.read_bytes() for p in sorted((root / f"pkg-{b}/dist").rglob(f"*.{ext}")))
        print(b, ext, f"{len(data):,}", f"{len(gzip.compress(data, 9)):,}")
