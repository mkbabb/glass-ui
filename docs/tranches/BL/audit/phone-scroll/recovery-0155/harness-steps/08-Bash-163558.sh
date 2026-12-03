cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && python3 - <<'EOF'
p='summarize-c8.py'
s=open(p).read()
add='''

def compact(r):
    """A probe cell in a few words (summarize-r5.py's): the swipes that moved the page, or
    'held'; whether the list scrolled; the root's overflow and the layer while open."""
    if r is None:
        return "not read"
    if r.get("error"):
        return "error (" + r["error"][:40].replace("|", "/") + ")"
    moved = []
    listed = False
    skipped = 0
    for w in r.get("swipes", []):
        if w.get("skipped"):
            skipped += 1
            continue
        d = w["post"]["scrollY"] - w["pre"]["scrollY"]
        tag = f"{w['where']}{'v' if w['dy'] > 0 else '^'}"
        if d:
            moved.append(f"{tag} {d:+d}")
        pl, ql = w["pre"].get("list") or {}, w["post"].get("list") or {}
        if w["where"] == "list" and w["dy"] < 0 and pl.get("present") and ql.get("scrollTop", 0) - pl.get("scrollTop", 0) > 0:
            listed = True
        if w.get("cancelled") or w.get("prevented"):
            moved.append(f"{tag} cancelled")
    o = r.get("afterOpen") or {}
    b = r.get("before") or {}
    c = r.get("afterClose") or {}
    if o and b and o.get("scrollY") != b.get("scrollY"):
        moved.append(f"open {o['scrollY'] - b['scrollY']:+d}")
    if c and r.get("beforeClose") and c.get("scrollY") is not None and c["scrollY"] != r["beforeClose"]["scrollY"]:
        moved.append(f"close {c['scrollY'] - r['beforeClose']['scrollY']:+d}")
    head = ("**" + ", ".join(moved) + "**") if moved else ("held" if not skipped else "no swipe")
    if listed:
        head += ", list scrolls"
    gone = (c.get("plate") or {}).get("present") is False
    st = (c.get("plate") or {}).get("state")
    shut = "" if (gone or st == "closed" or not c) else "; **open after the close**"
    return f"{head} ({o.get('rootOverflow')}, {o.get('layer')}){shut}"


def probe():
    for lane, size in (("chromium", "390x844"), ("chromium", "844x390"), ("webkit-touch", "390x844"), ("webkit-wheel", "390x844")):
        cols = []
        for tree in TREES:
            d = load(f"probe-all-{size}", lane, tree)
            if d:
                cols.append((tree, d))
        if not cols:
            continue
        print(f"\\n### probe, {lane} at {size}\\n")
        print("| cell | " + " | ".join(c[0] for c in cols) + " |")
        print("|---|" + "---|" * len(cols))
        keys, idx = [], {}
        for name, d in cols:
            for r in d[1:]:
                k = f"{r['surface']}:{r['n']}"
                if k not in keys:
                    keys.append(k)
                idx[(name, k)] = r
        for k in keys:
            print(f"| {k} | " + " | ".join(compact(idx.get((c[0], k))) for c in cols) + " |")


SECTIONS["probe"] = probe
'''
anchor='\nif __name__ == "__main__":'
assert s.count(anchor)==1
s=s.replace(anchor, add+anchor)
s=s.replace('["held", "halo", "exits", "rtl", "edge", "strip", "lands", "refit", "floor"]','["held", "halo", "exits", "rtl", "edge", "strip", "lands", "refit", "floor", "probe"]')
open(p,'w').write(s)
EOF
sed -n '/^def load/,/^def heldAt/p' summarize-c8.py; ls data/c8 | grep probe