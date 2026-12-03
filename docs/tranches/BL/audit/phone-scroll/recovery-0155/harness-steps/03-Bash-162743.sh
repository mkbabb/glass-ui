mkdir -p /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && cat > /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness/merge-c8.py <<'PYEOF'
"""merge-c8.py <tree>: the round-8 critic's reading of the record's merge notes for
repin-leave's patch beside cure.patch. The tree holds cure.patch, then repin-leave's patch
applied with `patch -p1 -F0 -N`, which leaves six hunks in four files as .rej files. This
resolves each as the notes say and removes the .rej and .orig files.

    python3 -I merge-c8.py <tree>
"""
import os
import sys

T = sys.argv[1]


def edit(rel, old, new):
    p = os.path.join(T, rel)
    s = open(p).read()
    assert s.count(old) == 1, (rel, s.count(old))
    open(p, "w").write(s.replace(old, new))


def parse(h):
    lines = h.split("\n")[1:]
    if lines and lines[-1] == "":
        lines = lines[:-1]
    old, new = [], []
    for ln in lines:
        if ln.startswith("\\"):
            continue
        if ln == "":
            old.append("")
            new.append("")
            continue
        c, t = ln[0], ln[1:]
        if c == " ":
            old.append(t)
            new.append(t)
        elif c == "-":
            old.append(t)
        elif c == "+":
            new.append(t)
    return old, new


def hunks(rel):
    return open(os.path.join(T, rel + ".rej")).read().split("\n@@ ")


# DialogContent.vue: the list without useLeaveFinished and with useOverlayOutside, and
# repin-leave's import below it.
edit(
    "src/components/dialog/DialogContent.vue",
    "    useLeaveFinished,\n    useModalShortcutBarrier,\n    useOverlayOutside,\n} from \"../_shared/overlay\";\n",
    "    useModalShortcutBarrier,\n    useOverlayOutside,\n} from \"../_shared/overlay\";\n"
    'import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";\n',
)

# Popover.vue: the one text the notes give.
edit(
    "src/components/popover/Popover.vue",
    """     * (`useOverlayOutside`). `true`: reka's modal discipline — focus trapped, outside
     * pointers disabled, the page behind inert — and the content stamps `aria-modal`
     * exactly then, because that is the one attribute this axis can enforce. Either
     * way, on touch a tap beside the popover closes it without pressing the page, as
     * beside an iPhone's popover.
""",
    """     * (`useOverlayOutside`). `true`: modal while open — focus held in the plate,
     * outside pointers taken, the page behind inert — and the content stamps
     * `aria-modal` exactly then, because that is the one attribute this axis can
     * enforce. The hold lifts at the close, so the page is live while it leaves.
     * Either way, on touch a tap beside the popover closes it without pressing the
     * page, as beside an iPhone's popover.
""",
)

# PopoverContent.vue: the union of the imports; repin-leave's script block whole; one
# layer under either condition, laid by outsideAttrs; repin-leave's content bindings.
PC = "src/components/popover/PopoverContent.vue"
edit(
    PC,
    'import type { DismissableContentEmits } from "../_shared/interaction";\n',
    "import type {\n    DismissableContentEmits,\n    PointerDownOutsideEvent,\n} from \"../_shared/interaction\";\n",
)
edit(PC, "    useDockParticipation,\n    useLeaveFinished,\n", "    useDockParticipation,\n    useExitPress,\n    useLeaveFinished,\n")
edit(PC, "    useOverlayOutside,\n    type FloatingPlacementProps,\n", "    useOverlayOutside,\n    useRootScrollLock,\n    type FloatingPlacementProps,\n")
edit(PC, 'import { usePopoverUnion } from "./popoverContext";\n',
     'import { useLeavingPopper } from "../_shared/overlay/leaving-popper";\nimport { usePopoverUnion } from "./popoverContext";\n')
o, n = parse(hunks(PC)[1])
cut = n.index("</script>")
block = "\n".join(n[: cut])
script_tail = "\n".join(o[: o.index("</script>")])
edit(PC, script_tail + "\n</script>", block + "\n</script>")
tpl_old = "\n".join(o[o.index("    <component :is=\"PortalComp\">"):])
tpl_new = "\n".join(n[n.index("    <component :is=\"PortalComp\">"):])
layer_rl = tpl_new[tpl_new.index("        <div\n"): tpl_new.index("        />\n") + len("        />\n")]
layer_one = (
    "        <div\n"
    '            v-if="outsideLayer || exitPress.blockOutside.value"\n'
    "            v-bind=\"outsideAttrs('var(--z-popover)', dock.portalAttrs.value)\"\n"
    "        />\n"
)
tpl_new = tpl_new.replace(layer_rl, layer_one)
cure_layer = "        <div v-if=\"outsideLayer\" v-bind=\"outsideAttrs('var(--z-popover)', dock.portalAttrs.value)\" />\n"
tpl_old = tpl_old.replace("    <component :is=\"PortalComp\">\n", "    <component :is=\"PortalComp\">\n" + cure_layer, 1)
edit(PC, tpl_old, tpl_new)

# SheetContent.vue: both import lists; repin-leave's root and re-indented content with
# cure.patch's one line beside the plate's :data-detents.
SC = "src/components/sheet/SheetContent.vue"
edit(
    SC,
    "    useLeaveFinished,\n    useModalShortcutBarrier,\n    useOverlayOutside,\n} from \"../_shared/overlay\";\n",
    "    useModalShortcutBarrier,\n    useOverlayOutside,\n} from \"../_shared/overlay\";\n"
    'import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";\n',
)
o, n = parse(hunks(SC)[1])
line = "            :data-past-edge=\"detented && live && edgeFloor > 0 ? '' : undefined\""


def ins(lst, add):
    out, done = [], False
    for l in lst:
        out.append(l)
        if not done and l.strip().startswith(":data-detents="):
            out.append(add)
            done = True
    return out


edit(SC, "\n".join(ins(o, line)) + "\n", "\n".join(ins(n, "    " + line)) + "\n")

for root, _, files in os.walk(os.path.join(T, "src")):
    for f in files:
        if f.endswith((".rej", ".orig")):
            os.remove(os.path.join(root, f))
print("merged", T)
PYEOF
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll && bash -c '
set -uo pipefail
for spec in m11:82d8691c8:repin-leave m12:697e7b750:repin-leave-1112; do
  IFS=: read -r n c p <<<"$spec"; T=trees/c8-$n; rm -rf "$T"; mkdir -p "$T"
  git -C /Users/mkbabb/Programming/glass-ui archive $c -- . ":(exclude)docs" ":(exclude)tests/docs" ":(exclude)tests-visual" | tar -x -C "$T"
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  (cd "$T" && patch -p1 -F0 -N -s < ../../cure.patch; echo "$n cure rc=$?"; patch -p1 -F0 -N -s < ../../harness/logs/c8/lanes/$p.patch; echo "$n $p rc=$?") 2>&1 | grep -E "rc=|failed"
  python3 -I harness/merge-c8.py "$T"
done
diff -rq trees/c8-m11/src trees/c8-merge/src && echo "scripted merge equals the hand merge"
'