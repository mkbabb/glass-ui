#!/usr/bin/env python3
"""run.py [rule...]: the glide model's cells for each rule named in variants.py (default:
JS, the rule as Slider.vue has it, and MEAN, B1, B2 beside it). A model of the seeking
witness, not a browser: each write retargets the glide from the drawn place."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import variants
from cells import report

for name in sys.argv[1:] or ["JS", "MEAN", "B1", "B2"]:
    print(f"== {name}")
    report(getattr(variants, name))
