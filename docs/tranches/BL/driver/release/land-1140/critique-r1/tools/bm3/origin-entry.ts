// The origin cell's page: the tree's own Dialog, opened from the control on the page
// (`#opener`), so its plate grows from that control's box. `window.__openDialog()` opens it.
import { createApp, h, ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

const open = ref(false);
const opener = document.getElementById("opener") as HTMLElement;
createApp({
    render: () =>
        h(
            Dialog,
            { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v), origin: opener },
            () =>
                h(DialogContent, null, () => [
                    h(DialogTitle, null, () => "Grown from its opener"),
                    h(DialogDescription, null, () => "A plate grown from the control that opened it, landing at its own box."),
                ]),
        ),
}).mount("#app");
(window as unknown as { __openDialog: () => void }).__openDialog = () => {
    open.value = true;
};
