# devsel11.py <trig8 log> <trig8 log>: MEASURE-11 part H5, the second resume (RU-202 as amended): trig8's select-touch and
# select-touch-item read on the dev server and on the build (Chromium), printed side by side, step by step: the element
# under the press, the seat against the port, the events the page received, the surface's and the dock's state.
import json, sys
logs = [json.load(open(f)) for f in sys.argv[1:]]
for key in ["select-touch", "select-touch-item"]:
    print(f"== {key}")
    for f, d in zip(sys.argv[1:], logs):
        c = d["cells"].get(key, {}); name = f.split("/")[-1]
        if "error" in c: print(f"   {name}: ERROR {c['error'][:200]}"); continue
        print(f"   {name}: pass {c.get('pass')}; dock open first {c.get('dock0')}, opened {c.get('opened')}, closed {c.get('closed')}, still closed {c.get('stillClosed')}, reopened {c.get('reopened')}, dock open after {c.get('dockOpen')}; states {c.get('states')}")
        if c.get("swipe"): print(f"      swipe: {json.dumps(c['swipe'])[:300]}")
        for s in c.get("steps", []):
            print(f"      {s.get('label')}: at {s.get('at')} under {s.get('elementFromPoint')}; seat {s.get('seat')} port {s.get('port')}; surface open {s.get('surfaceOpen')}, dock open {s.get('dockOpen')}, active {s.get('active')}")
            print(f"         events: {' '.join(s.get('events', []))[:900]}")
