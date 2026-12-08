import sys
p = sys.argv[1] + "/src/components/command/README.md"; s = open(p).read()
a = '''- Matches are ordered by score, ties in the order you wrote the rows. A word typed from
  its start outranks the same letters gathered from across the text, and a shorter text
  outranks a longer one.'''
assert s.count(a) == 1
s = s.replace(a, '''- Matches are ordered by score, ties in the order you wrote the rows. A word typed from
  its start outranks the same letters gathered from across the text, a whole word
  outranks a word it begins ("wake" puts "Wake County" before "Wakefield"), and a shorter
  text outranks a longer one.''', 1)
open(p, "w").write(s)
