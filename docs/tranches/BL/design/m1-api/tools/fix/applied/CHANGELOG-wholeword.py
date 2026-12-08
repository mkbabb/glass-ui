import sys
p = sys.argv[1] + "/CHANGELOG.md"; s = open(p).read()
a = '''  match, and a word typed from its start outranks the same letters gathered from across a
  title ("wcpss" still finds "Wake County Public School System"). Each word'''
assert s.count(a) == 1
s = s.replace(a, '''  match, a word typed from its start outranks the same letters gathered from across a
  title ("wcpss" still finds "Wake County Public School System"), and a whole word
  outranks a word it begins ("wake" puts "Wake County" before "Wakefield"). Each word''', 1)
open(p, "w").write(s)
