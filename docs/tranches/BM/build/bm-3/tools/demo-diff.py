# demo-diff.py: round 2's cure demo build (builds/demo-r2) against round 3's
# (builds/demo-cure): the sheets by hash, and every asset with its content-hash names
# normalised, so a file that differs only by a renamed import does not count. Writes
# readings/w3/demo-diff.txt. Read-only.
import hashlib, os, re
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3"
A, B = f"{L}/builds/demo-r2/assets", f"{L}/builds/demo-cure/assets"
H = re.compile(rb"-[A-Za-z0-9_-]{8}(?=\.(?:js|css|json|svg|woff2|png|wasm))")
def norm(d):
    m = {}
    for f in sorted(os.listdir(d)):
        base = re.sub(r"-[A-Za-z0-9_-]{8}(?=\.)", "", f)
        m.setdefault(base, []).append(H.sub(b"-H", open(os.path.join(d, f), "rb").read()))
    return m
a, b = norm(A), norm(B)
lines = []
for d, label in ((A, "round 2"), (B, "round 3")):
    for f in sorted(os.listdir(d)):
        if re.match(r"index-.*\.css$", f):
            lines.append(f"{label} main sheet {f} sha256 {hashlib.sha256(open(os.path.join(d, f), 'rb').read()).hexdigest()[:16]}")
lines.append(f"assets: {len(a)} and {len(b)}; in one build only: {sorted(set(a) ^ set(b)) or 'none'}")
lines.append(f"content differs (hash names normalised): {[k for k in a if sorted(a[k]) != sorted(b.get(k, []))] or 'none'}")
out = "\n".join(lines) + "\n"
open(f"{L}/readings/w3/demo-diff.txt", "w").write(out)
print(out, end="")
