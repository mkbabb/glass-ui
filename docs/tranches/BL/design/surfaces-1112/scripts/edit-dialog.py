import sys
T = sys.argv[1]
def sub(path, old, new, count=1):
    p = f"{T}/{path}"
    s = open(p).read()
    if s.count(old) != count:
        raise SystemExit(f"{path}: expected {count} of {old[:60]!r}, found {s.count(old)}")
    open(p, "w").write(s.replace(old, new))

sub("src/components/dialog/Dialog.vue",
    'import { DialogRoot, useForwardPropsEmits } from "reka-ui";\n',
    'import { DialogRoot, useForwardPropsEmits } from "reka-ui";\nimport { provideDialogModal, useInShadow } from "../_shared/overlay/shadow-modal";\n')
sub("src/components/dialog/Dialog.vue",
    'const forwarded = useForwardPropsEmits(rootProps, emits);\n</script>',
    '''const forwarded = useForwardPropsEmits(rootProps, emits);

// reka's modal content cannot hide a page from inside a shadow root (`shadow-modal.ts`): there
// reka gets a non-modal dialog and the content holds the page itself.
const modal = computed(() => (forwarded.value as { modal?: boolean }).modal ?? true);
provideDialogModal(modal);
const inShadow = useInShadow();
const rootBindings = computed(() => ({ ...forwarded.value, modal: modal.value && !inShadow.value }));
</script>''')
sub("src/components/dialog/Dialog.vue",
    '<DialogRoot data-slot="dialog" v-bind="forwarded">',
    '<DialogRoot data-slot="dialog" v-bind="rootBindings">')

# ModalOverlay: the scrim follows the declared modality.
sub("src/components/dialog/ModalOverlay.vue",
    'import ModalScrim from "./ModalScrim.vue";\n',
    'import ModalScrim from "./ModalScrim.vue";\nimport { useDialogModal } from "../_shared/overlay/shadow-modal";\n')
sub("src/components/dialog/ModalOverlay.vue",
    'const root = injectDialogRootContext();\n</script>',
    'const root = injectDialogRootContext();\nconst modal = useDialogModal();\n</script>')
sub("src/components/dialog/ModalOverlay.vue",
    'v-if="root.modal.value"',
    'v-if="modal"')
print("ok")
