# seatmark15m.py <out-dir> <rows.json[.gz]>...: MEASURE-15 part M. On this build a change of the seats no longer sets data-morphing
# (part S, S.9), and judge13's lane, inside and overlap clauses, ink10's held carriage and read6 read only rows that carry it, so a
# seat change's travel went unread. This writes each rows file again with the attribute on the rows of a travel that has none: from the
# row the root's box or the plate's first changes to the row the plate stops (a pause of three rows ends it). Nothing else changes.
import gzip, json, os, sys
out = sys.argv[1]; os.makedirs(out, exist_ok=True); n = k = 0
B = lambda e: None if not e or e.get("x") is None else (e["x"], e["y"], e["w"], e["h"])
def moved(a, b, eps): return a is not None and b is not None and any(abs(p - q) > eps for p, q in zip(a, b))
for f in sys.argv[2:]:
    op = gzip.open if f.endswith(".gz") else open; d = json.load(op(f)); R = d["rows"]; hot = [False] * len(R)
    for i in range(1, len(R)):
        a, b = R[i - 1]["el"], R[i]["el"]
        if moved(B(a.get("dock")), B(b.get("dock")), 0.5) or moved(B(a.get("plate")), B(b.get("plate")), 0.01): hot[i] = True
    i = 0
    while i < len(R):
        if not hot[i]: i += 1; continue
        j = e = i
        while j < len(R) and j - e <= 3:
            if hot[j]: e = j
            j += 1
        if not any((R[q]["el"].get("dock") or {}).get("a:data-morphing") is not None for q in range(max(0, i - 2), min(len(R), e + 2))):
            for q in range(i, e + 1):
                if R[q]["el"].get("dock"): R[q]["el"]["dock"]["a:data-morphing"] = ""
            k += 1
        i = e + 1
    p = os.path.join(out, os.path.basename(f)[:-3] if f.endswith(".gz") else os.path.basename(f)); json.dump(d, open(p, "w")); n += 1
print(f"{n} rows files, {k} seat-change travels marked")
