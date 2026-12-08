# paper11.py <ink9 log>...: MEASURE-11 part H4, the second resume (RU-227): the static paper dock's marks (ink9's
# `--pages paper`, m11/paper.stage.vue) judged on the mark's 1.2 bound (ink9 judges a mark against v11.0.2's reading on
# the cell, and the paper dock has none), with every word and glyph failure ink9 prints. One line a mark.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f)); bad = 0; n = 0
    print(f"== {f.split('/')[-1]} ({d.get('engine')}, {d.get('label')}, cstep {d.get('cstep')})")
    for c in d["cells"]:
        if c.get("page") != "paper" or c.get("posture") != "open": continue
        for m in c.get("marks", []):
            n += 1; ok = m.get("mark") is not None and m["mark"] >= 1.2; bad += (not ok)
            print(f"   {c['ground']} {c['scheme']} {c.get('dock')}: mark {m.get('name')} {m.get('mark')} (fill {m.get('fill')} on {m.get('ground')}) -> {'pass' if ok else 'FAIL'} (bound 1.2)")
        for x in c.get("fails", []): print(f"   {c['ground']} {c['scheme']}: {x.get('kind')} {x.get('text')} {x.get('cr')} FAIL")
    print(f"   {n} marks, {bad} under 1.2")
