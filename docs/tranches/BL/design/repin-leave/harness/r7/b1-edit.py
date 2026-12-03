"""b1-edit.py <tree> (repin-leave round 7, B1): useHeldLeaveFinished returns the content's
data-leave-key, and the Dialog and the Sheet spread it again on their content."""
import pathlib, sys
t = pathlib.Path(sys.argv[1])
def sub(rel, old, new, count=1):
    p = t / rel
    s = p.read_text()
    assert s.count(old) == count, (rel, old, s.count(old))
    p.write_text(s.replace(old, new))
h = "src/components/_shared/overlay/held-leave.ts"
sub(h, 'import { onBeforeUnmount, watch } from "vue";', 'import { onBeforeUnmount, useId, watch } from "vue";')
sub(h, "    emit: () => void;\n}): void {", '    emit: () => void;\n}): { attrs: { "data-leave-key": string } } {')
sub(h, "        if (!o.open() && o.present()) finish();\n    });\n}", '        if (!o.open() && o.present()) finish();\n    });\n    return { attrs: { "data-leave-key": useId() } };\n}')
for rel in ("src/components/dialog/DialogContent.vue", "src/components/sheet/SheetContent.vue"):
    sub(rel, "\nuseHeldLeaveFinished({", "\nconst leave = useHeldLeaveFinished({")
    p = t / rel
    s = p.read_text()
    old = "disableOutsidePointerEvents: exitPress.blockOutside.value,\n"
    i = s.index(old) + len(old)
    indent = s[s.rfind("\n", 0, s.index(old)) + 1 : s.index(old)]
    p.write_text(s[:i] + indent + "...leave.attrs,\n" + s[i:])
print("ok", t)
