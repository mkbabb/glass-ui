# r8-lead.py <tree>: puts back round 8's lead in useSpringMount.ts (the hold watch stops the
# lead when the hold lets go; the handover only clears it), the code the round-8 critic's
# R8-1 read. For the red tree only.
import sys, pathlib
p = pathlib.Path(sys.argv[1]) / "src/composables/motion/spring/useSpringMount.ts"
s = p.read_text()
for old, new in [
    ("""            wait();
            return;
        }
        enter();
    });""", """            wait();
            return;
        }
        stopLead();
        enter();
    });"""),
    ("""            if (!passed) return;
            stopLead();
            leadPosition.value = null;""", """            if (passed) leadPosition.value = null;"""),
]:
    assert s.count(old) == 1, old[:40]
    s = s.replace(old, new)
p.write_text(s)
