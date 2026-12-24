# Settles the tile over upkeep in accessibility.css: upkeep's outline stands, and the tile is left out of it, since it draws its own chosen edge.
import re, sys
p = sys.argv[1] + "/src/styles/accessibility.css"; s = open(p).read()
s, n = re.subn(r"<<<<<<< [^\n]*\n(.*?)=======\n.*?>>>>>>> [^\n]*\n", lambda m: m[1].replace("):not(.control-bit) {", ').not(X) {'.replace(").not(X)", '):not(.control-bit, .toggle-group__item[data-shape="cell"])')), s, flags=re.S)
assert n == 1; open(p, "w").write(s)
