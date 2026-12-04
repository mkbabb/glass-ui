"""Ports' row 64 (c): the glass sheet's plate takes no backdrop sample beside its band.
python3 edit-r64c.py <tree>."""
import sys

p = f"{sys.argv[1]}/src/components/sheet/styles.css"
s = open(p).read()
old = """    :where([data-slot="sheet-content"][data-surface="glass"]) {
        backdrop-filter: none;
    }
"""
new = """    /* The surface is no sampler. Its rung (`.glass-floating`) writes its own blur at a
       class's weight, which a `:where()` rule cannot outrank, so the plate sampled the page
       under the band, on the same box. The sheet's own pair of attributes says none. */
    [data-slot="sheet-content"][data-surface="glass"] {
        backdrop-filter: none;
    }
"""
if s.count(old) != 1:
    raise SystemExit("expected one rule")
open(p, "w").write(s.replace(old, new))
