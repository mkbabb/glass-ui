import sys
p = sys.argv[1] + "/src/composables/search/match.ts"; s = open(p).read()
a = '''        if (last === text.length - 1 || startsWord(text, last + 1)) score += 4;'''
assert s.count(a) == 1
s = s.replace(a, '''        const next = text[last + 1];
        if (next === undefined || SEPARATORS.includes(next) || startsWord(text, last + 1)) score += 4;''', 1)
open(p, "w").write(s)
