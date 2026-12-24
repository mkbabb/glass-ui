# Derives bl-1141-landing.js from bl-1140-landing-4.js. usage: gen_land1141.py NOW
import re, sys
D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(D + "bl-1140-landing-4.js").read()
b = open(D + "briefs/land-1141.txt").read().strip().replace("{NOW}", sys.argv[1])
q = b.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
s, n = re.subn(r'const BRIEF = ".*?"\n', lambda m: 'const BRIEF = "' + q + '"\n', s, count=1, flags=re.S); assert n == 1
s, n = re.subn(r"description: '.*?',\n", "description: 'the 11.4.1 landing on v11.4.0: the tests lane\\\\'s four rows, the rest read wherever ownership ends, the Slider without popover support, then the whole release reading; build then integration critic, up to 3 rounds (Opus)',\n", s, count=1); assert n == 1
for a, c in [
    ("'bl-1140-landing-4'", "'bl-1141-landing'"), ("/driver/release/land-1140-4'", "/driver/release/land-1141'"),
    ("land1140d-", "land1141-"), ("11.4.0 landing (part 4 of 4)", "11.4.1 landing"), ("release/11.4.0 as it stands", "release/11.4.1 as it stands"),
    ("expect claude-opus-5-5", "expect claude-opus-5-6, or claude-opus-5-5"),
    ("from a kernel zone of 16M, and refuses browser runs when free disk is under 40 GB (it clears above 60 GB)", "from a kernel zone of 20M, and refuses browser runs when free disk is under 30 GB (it clears above 40 GB)"),
]:
    assert a in s, a
    s = s.replace(a, c)
assert "land1140" not in s
open(D + "bl-1141-landing.js", "w").write(s)
