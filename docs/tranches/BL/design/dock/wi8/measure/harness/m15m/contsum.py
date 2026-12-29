# contsum.py <engine>: MEASURE-15 part M, the row's cells in one page: each cont-*.txt's record and track counts, every RED record
# with its worst track, the loop errors by act and at load over all takes, the neighbours' largest one-frame move by cell.
import re, sys, glob, os, collections
E = sys.argv[1]; O = os.path.dirname(os.path.abspath(__file__)) + "/../../logs/m15m"
for f in sorted(glob.glob(f"{O}/cont-*.{E}.txt")):
    n = os.path.basename(f)[5:].split(".")[0]; t = open(f).read().splitlines()
    print(f"## {n}: {t[-1] if t else 'EMPTY'}")
    red = [i for i, l in enumerate(t) if l.endswith("-> RED")]
    for i in red[:40]:
        tr = [l.strip()[:150] for l in t[i+1:i+4] if l.startswith("    ")]
        print("  RED", t[i].split("|", 1)[1][:130]); [print("      ", x) for x in tr[:3]]
    x = f"{O}/{n}.{E}.txt"
    if os.path.exists(x):
        le = collections.Counter(); nb = {}; load = []
        for l in open(x):
            m = re.match(r"(\S+) \S+ (\d+) (.*?) \| (.*?): .*?neighbours ([\d.]+) px \((.*?)\), ([\d.]+) in one frame; loop errors (\d+)", l)
            if m:
                k = f"{m[1]} {m[2]} {m[4]}"; le[k] += int(m[8]); kk = f"{m[1]} {m[2]}"; nb[kk] = max(nb.get(kk, 0), float(m[7]))
            if "loop errors at load" in l: load.append(l.strip())
        print("  loop errors by act:", {k: v for k, v in le.items() if v} or 0, "| at load:", load); print("  neighbours' largest one-frame move:", nb)
