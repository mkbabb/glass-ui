# cssbytes.py <dist>...: every .css asset of each build, raw and gzip level 9, and the
# hint and strip rules' share (the chunks that carry .segmented-tabs or the hint plate).
import gzip, pathlib, sys
for d in sys.argv[1:]:
    raw = gz = n = 0
    part = {"strip": [0, 0], "hint": [0, 0]}
    for p in sorted(pathlib.Path(d).rglob("*.css")):
        b = p.read_bytes()
        z = len(gzip.compress(b, 9))
        raw += len(b); gz += z; n += 1
        t = b.decode("utf8", "replace")
        if ".segmented-tabs" in t: part["strip"][0] += len(b); part["strip"][1] += z
        if 'data-reveal="tooltip"' in t or "data-reveal=tooltip" in t: part["hint"][0] += len(b); part["hint"][1] += z
    print(f"{pathlib.Path(d).name}: {n} css assets, {raw} raw, {gz} gzip; chunks with the strip {part['strip'][0]}/{part['strip'][1]}; with the hint plate {part['hint'][0]}/{part['hint'][1]}")
