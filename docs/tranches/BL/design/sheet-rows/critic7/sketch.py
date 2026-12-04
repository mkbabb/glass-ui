"""sketch.py <use.ts>: the round-7 critic's sketch of a cure, for a reading only: a menu or a
drag ends the hold only if the page has not cancelled it, read once its dispatch is over."""
import sys
from pathlib import Path
p = Path(sys.argv[1])
s = p.read_text()
old = '''    function endPresses() {
        pressing.clear();
        if (!resume) resume = requestAnimationFrame(runOn);
    }'''
new = '''    function endPresses(event: Event) {
        const mine = holding;
        setTimeout(() => {
            if (event.defaultPrevented || !mine || holding !== mine) return;
            pressing.clear();
            if (!resume) resume = requestAnimationFrame(runOn);
        }, 0);
    }'''
assert s.count(old) == 1
p.write_text(s.replace(old, new))
