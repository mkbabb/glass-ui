"""Swap useDialogModal for useDialogRoot in the lane's copy of shadow-modal.ts."""
p = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112/src/shadow-modal.ts"
s = open(p).read()
old = """/** The dialog's declared modality; reka's own flag where no glass root declared one. */
export function useDialogModal(): ComputedRef<boolean> {
    const declared = inject(DIALOG_MODAL, null);
    const root = injectDialogRootContext();
    return declared ?? computed(() => root.modal.value);
}"""
new = """/** reka's dialog root, its `modal` the declared one where a glass root declared it. */
export function useDialogRoot(): ReturnType<typeof injectDialogRootContext> {
    const root = injectDialogRootContext();
    const declared = inject(DIALOG_MODAL, null);
    return declared ? { ...root, modal: declared as unknown as typeof root.modal } : root;
}"""
assert s.count(old) == 1
s = s.replace(old, new)
s = s.replace("from `useDialogModal`.", "from `useDialogRoot`.")
open(p, "w").write(s)
print("ok")
