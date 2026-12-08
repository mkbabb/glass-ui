import sys
T = sys.argv[1]
def edit(rel, pairs):
    p = f"{T}/{rel}"; s = open(p).read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60])
        s = s.replace(a, b, 1)
    open(p, "w").write(s)
edit("src/composables/search/match.ts", [
('''    // The whole pattern as one run from a word's start: a word typed outranks the same
    // letters gathered from across the text.
    const run = matches[matches.length - 1] - matches[0] === matches.length - 1;
    if (run && startsWord(text, matches[0])) score += 2 * matches.length;
    return { score, matches };''',
'''    // The whole pattern as one run from a word's start: a word typed outranks the same
    // letters gathered from across the text, and a whole word outranks a word it begins.
    const last = matches[matches.length - 1];
    const run = last - matches[0] === matches.length - 1;
    if (run && startsWord(text, matches[0])) {
        score += 2 * matches.length;
        if (last === text.length - 1 || startsWord(text, last + 1)) score += 4;
    }
    return { score, matches };'''),
(''' * matched letters costs 3; the whole pattern as one run from a word's start adds 2 a
 * letter; each character of the text past the pattern's length costs 0.1. The first''',
''' * matched letters costs 3; the whole pattern as one run from a word's start adds 2 a
 * letter, and 4 more when the run is the whole word; each character of the text past the
 * pattern's length costs 0.1. The first'''),
])
edit("tests/composables/search/engine.test.ts", [
('''        expect(wake.slice(0, 3).sort()).toEqual(["1", "2", "3"]);''',
'''        expect(wake.slice(0, 3).sort()).toEqual(["1", "2", "3"]);
        // The two rows where "wake" is a whole word come before the one it begins.
        expect(wake.slice(0, 2).sort()).toEqual(["1", "3"]);'''),
])
