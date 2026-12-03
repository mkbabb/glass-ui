# Row 150: the velocity bridge's comment names its one reader in the slider.
import sys
p = sys.argv[1]
s = open(p).read()
old = '''/* The weight-train velocity bridge. Writes the bounded `--atom-drag-v` and the ONE
   registered velocity term `--flex-vel` on the resolved host during the drag window
   only; the rAF tears down on release. The loupe is mirrored because it is teleported
   out of the host's inheritance. */'''
new = '''/* The velocity bridge. The loupe reads its registered velocity term `--flex-vel` to
   back off during a fast throw. It writes on the resolved host during the drag window
   only, and its rAF tears down on release. The loupe is mirrored because it is
   teleported out of the host's inheritance. */'''
assert s.count(old) == 1
open(p, "w").write(s.replace(old, new))
