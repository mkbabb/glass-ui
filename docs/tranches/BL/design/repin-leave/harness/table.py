"""table.py — the witness counts per suite, tree and engine, as markdown rows, from logs/.

Each row: suite, tree, engine, cells, green, red, unread; then each cell that is not green
in every scheme and motion, with its green count, so a reader sees where a red or an unread
sits."""
import collections
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from sum import verdict  # noqa: E402

LOGS = pathlib.Path(__file__).parent / "logs"
rows = []
for path in sorted(LOGS.glob("*-*-*.jsonl")):
    tag, engine, suite = path.stem.split("-", 2)
    if "." in suite or tag not in ("base", "cure", "base211", "cure211", "jointbase", "joint"):
        continue
    counts = collections.Counter()
    by = collections.defaultdict(collections.Counter)
    for line in path.open():
        r = json.loads(line)
        ok, _ = verdict(suite, r)
        counts[ok] += 1
        surface = r["id"].rsplit("-", 1)[0] if suite in ("tap", "over") else r["id"]
        by[surface][ok] += 1
    detail = ", ".join(f"{k} {v[True]}/{sum(v.values())}" for k, v in sorted(by.items()) if v[True] < sum(v.values())) or "all"
    rows.append(f"| {suite} | {tag} | {engine} | {sum(counts.values())} | {counts[True]} | {counts[False]} | {counts[None]} | {detail} |")
print("| suite | tree | engine | cells | green | red | unread | cells not all green |")
print("|---|---|---|---|---|---|---|---|")
print("\n".join(rows))
