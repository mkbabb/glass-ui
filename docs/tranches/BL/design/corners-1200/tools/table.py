"""table.py [site]: the census by key and site (code+test lines at every ref, deduplicated by file and line), or one site's lines."""
import collections, pathlib, sys
R = [l.split("\t") for l in (pathlib.Path(__file__).parent.parent / "readings/census.tsv").read_text().splitlines()]
KEYS = ["--radius-bar", "data-shape=bar", "useBarShape", "--radius-strip", "--radius-panel", "rounded-panel", "--radius-xl", "rounded-xl", "--radius-badge", "--radius-tab", "--radius-button", "--radius-dialog", "--radius", "rounded (bare)", "--radius-lg", "--radius-xs", "--radius-sm/md/2xl/3xl", "shadow-scale", "ChipMode", "data-mode chip", "data-mode bare", "h-mode", "Chip tag mode", "Chip tag shape", "Chip tag @remove", "glass-chip--pill", "glass-fill-tinted", "Card corner"]
if len(sys.argv) > 1:
    seen = set()
    for s, ref, sha, k, f, n, kind, t in R:
        if s != sys.argv[1] or k not in KEYS or (k, f, n, t) in seen: continue
        seen.add((k, f, n, t)); print(f"{ref}\t{k}\t{f}:{n}\t{kind}\t{t[:150]}")
else:
    sites = list(dict.fromkeys(r[0] for r in R)); c = collections.defaultdict(set)
    for s, ref, sha, k, f, n, kind, t in R:
        if kind != "comment": c[k, s].add((ref, f, n))
    print("| Name | " + " | ".join(sites) + " |\n|---|" + "---|" * len(sites))
    for k in KEYS:
        def cell(s):
            by = collections.Counter(r for r, _, _ in c[k, s]); return max(by.values()) if by else "·"
        if any(c[k, s] for s in sites): print(f"| `{k}` | " + " | ".join(str(cell(s)) for s in sites) + " |")
