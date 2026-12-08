import sys
p = sys.argv[1] + "/CHANGELOG.md"; s = open(p).read()
a = '''  24 px disc perched on the surface's start corner, its centre on the corner curve's apex,
  about two thirds outside the plate, with its own fill and hairline ring. A coarse pointer
  gets 44 px around it.'''
assert s.count(a) == 1
s = s.replace(a, '''  24 px disc perched on the surface's start corner, its centre on the corner's curve, about
  half of it outside the plate, with its own fill and hairline ring. An edge sheet brings it
  in from the screen's edge until it is whole. A coarse pointer gets 44 px around it.''', 1)
open(p, "w").write(s)
