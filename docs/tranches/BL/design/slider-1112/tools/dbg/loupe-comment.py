# Row 219: the loupe's scrubber-only note names `veiled`, the carriers being gone.
import sys
p = sys.argv[1]
s = open(p).read()
a = s.index("/* THE LOUPE IS SCRUBBER-ONLY, and the code says so in ONE place.")
b = s.index("needs its own close path first, not a background rule. */", a) + len("needs its own close path first, not a background rule. */")
s = s[:a] + '''/* THE LOUPE IS SCRUBBER-ONLY, and the code says so in ONE place: it mounts off
   `veiled`, which opens only for the scrubber, so the spectrum never raises a lens and
   this sheet carries no spectrum arm for it. */''' + s[b:]
open(p, "w").write(s)
