"""Row 85's edits, applied to a tree: python3 edit-r85.py <tree>."""
import shutil
import sys

T = sys.argv[1]
LANE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112"


def sub(path, old, new, count=1):
    p = f"{T}/{path}"
    s = open(p).read()
    if s.count(old) != count:
        raise SystemExit(f"{path}: expected {count} of {old[:70]!r}, found {s.count(old)}")
    open(p, "w").write(s.replace(old, new))


shutil.copy(f"{LANE}/src/shadow-modal.ts", f"{T}/src/components/_shared/overlay/shadow-modal.ts")

# The root: reka gets a non-modal dialog where the content lands in a shadow root.
sub("src/components/dialog/Dialog.vue",
    'import { DialogRoot, useForwardPropsEmits } from "reka-ui";\n',
    'import { DialogRoot, useForwardPropsEmits } from "reka-ui";\n'
    'import { provideDialogModal, useInShadow } from "../_shared/overlay/shadow-modal";\n')
sub("src/components/dialog/Dialog.vue",
    "const forwarded = useForwardPropsEmits(rootProps, emits);\n</script>",
    """const forwarded = useForwardPropsEmits(rootProps, emits);

// reka's modal content cannot hide a page from inside a shadow root (`shadow-modal.ts`): there
// reka gets a non-modal dialog and the content holds the page itself.
const modal = computed(() => (forwarded.value as { modal?: boolean }).modal ?? true);
provideDialogModal(modal);
const inShadow = useInShadow();
const rootBindings = computed(() => ({ ...forwarded.value, modal: modal.value && !inShadow.value }));
</script>""")
sub("src/components/dialog/Dialog.vue",
    '<DialogRoot data-slot="dialog" v-bind="forwarded">',
    '<DialogRoot data-slot="dialog" v-bind="rootBindings">')

# The scrim, the plate and the sheet read the declared modality.
sub("src/components/dialog/ModalOverlay.vue",
    'import { Presence, injectDialogRootContext } from "reka-ui";\n',
    'import { Presence } from "reka-ui";\n')
sub("src/components/dialog/ModalOverlay.vue",
    'import ModalScrim from "./ModalScrim.vue";\n',
    'import ModalScrim from "./ModalScrim.vue";\nimport { useDialogRoot } from "../_shared/overlay/shadow-modal";\n')
sub("src/components/dialog/ModalOverlay.vue",
    "const root = injectDialogRootContext();\n",
    "const root = useDialogRoot();\n")

for path, slot in (("src/components/dialog/DialogContent.vue", "dialog"), ("src/components/sheet/SheetContent.vue", "sheet")):
    sub(path, "    injectDialogRootContext,\n", "")
    sub(path,
        'import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";\n',
        'import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";\n'
        'import { useDialogRoot, useShadowModal } from "../_shared/overlay/shadow-modal";\n')
    sub(path, "const dialogRoot = injectDialogRootContext();\n", "const dialogRoot = useDialogRoot();\n")
    sub(path,
        f"""const resolveContentEl = (): HTMLElement | null =>
    (contentAnchorEl.value?.closest(
        '[data-slot="{slot}-content"]',
    ) as HTMLElement | null) ?? null;
""",
        f"""const resolveContentEl = (): HTMLElement | null =>
    (contentAnchorEl.value?.closest(
        '[data-slot="{slot}-content"]',
    ) as HTMLElement | null) ?? null;
const shadow = useShadowModal({{ modal: () => dialogRoot.modal.value, content: resolveContentEl }});
""")

sub("src/components/dialog/DialogContent.vue",
    '            @pointer-down-outside="exitPress.letThrough($event) || refuse($event)"\n',
    '            @pointer-down-outside="shadow.pointerDownOutside($event); exitPress.letThrough($event) || refuse($event)"\n'
    '            @focus-outside="shadow.focusOutside"\n')
sub("src/components/sheet/SheetContent.vue",
    '                @pointer-down-outside="exitPress.letThrough"\n',
    '                @pointer-down-outside="shadow.pointerDownOutside($event); exitPress.letThrough($event)"\n'
    '                @focus-outside="shadow.focusOutside"\n')
print("ok")
