// The page inside-modal.browser.test.ts drives: each part that opens a list, a menu or a
// panel, inside each surface on the modal rung, and a second Dialog that opens over them.

import "./inside-modal.fixture.css";
import { createApp, defineComponent, h, reactive, ref, type VNode } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import {
    ContextMenu,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@glass/components/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { toast, Toaster } from "@glass/components/toast";

export const SURFACES = ["dialog", "dialog-beside", "sheet", "expandable"] as const;
export const PARTS = ["select", "select-grow", "popover", "popover-grow", "hover", "menu", "sub", "context"] as const;
export type Surface = (typeof SURFACES)[number] | "page";
export type Part = (typeof PARTS)[number];

/** What is open, written by the test. A pinned part stays open when focus leaves it. `secondModal`
 *  is the second Dialog's `modal`; `raised` gives the surface and the panel a site's own z-index. */
export const open = reactive({
    surface: false,
    part: false,
    pinned: false,
    sub: false,
    second: false,
    secondModal: true,
    raised: false,
    hint: false,
});
const button = { type: "button", "data-testid": "opener" };
const text = (id: string, n = 5) =>
    h("div", { "data-testid": id }, Array.from({ length: n }, (_, i) => h("p", `Row ${i + 1}`)));

const set = (value: boolean) => void (open.part = value || open.pinned);
const chosen = ref("b");
function part(kind: Part, inside?: VNode): VNode {
    const props = { open: open.part, "onUpdate:open": set };
    if (kind === "select" || kind === "select-grow")
        return h(Select, { ...props, modelValue: chosen.value, grow: kind === "select-grow" }, () => [
            h(SelectTrigger, { "aria-label": "Year", style: "width: 160px" }, () => h(SelectValue)),
            h(SelectContent, () => ["a", "b", "c", "d"].map((v) => h(SelectItem, { value: v }, () => `Year ${v}`))),
        ]);
    if (kind === "popover" || kind === "popover-grow" || kind === "hover")
        return h(Popover, { ...props, grow: kind === "popover-grow", ...(kind === "hover" ? { trigger: "hover" as const } : {}) }, () => [
            h(PopoverTrigger, { asChild: true }, () => h("button", button, "Open")),
            h(PopoverContent, { "aria-label": "Panel", class: open.raised ? "z-[200]" : "" }, () => [text("panel"), inside]),
        ]);
    const rows = () => [
        h(DropdownMenuItem, () => "One"),
        h(DropdownMenuItem, () => "Two"),
        h(DropdownMenuSub, { open: open.sub }, () => [
            h(DropdownMenuSubTrigger, () => "More"),
            h(DropdownMenuSubContent, () => ["Three", "Four", "Five"].map((v) => h(DropdownMenuItem, () => v))),
        ]),
    ];
    if (kind === "context")
        return h(ContextMenu, () => [
            h(DropdownMenuTrigger, { asChild: true }, () => h("button", button, "Right-click")),
            h(DropdownMenuContent, { "aria-label": "Menu" }, () => ["One", "Two", "Three"].map((v) => h(DropdownMenuItem, () => v))),
        ]);
    return h(DropdownMenu, props, () => [
        h(DropdownMenuTrigger, { asChild: true }, () => h("button", button, "Open")),
        h(DropdownMenuContent, { "aria-label": "Menu" }, rows),
    ]);
}

const dialog = (id: "surface" | "second", modal: boolean, body: () => unknown, Content: unknown = DialogContent) =>
    h(Dialog, { open: open[id], modal, "onUpdate:open": (v: boolean) => void (open[id] = v) }, () =>
        h(Content as typeof DialogContent, { "data-testid": id, style: "height: 640px", class: open.raised && id === "surface" ? "z-[150]" : "" }, () => [h(DialogTitle, () => id), body()]),
    );
const hint = () =>
    h(TooltipProvider, () =>
        h(Tooltip, { open: open.hint }, () => [
            h(TooltipTrigger, { asChild: true }, () => h("button", { type: "button" }, "Hint")),
            h(TooltipContent, () => "A hint"),
        ]),
    );

const Page = defineComponent({
    props: { surface: { type: String, required: true }, kind: { type: String, required: true } },
    setup: (props) => () => {
        const kind = props.kind as Part;
        // The second Dialog is opened from the panel where the part is one, else from beside it.
        const second = () => dialog("second", open.secondModal, () => text("second-body", 2));
        const inside = () => (kind === "popover" ? part(kind, second()) : h("div", [part(kind), second()]));
        const body = () => h("div", [inside(), hint()]);
        return h("main", { style: "padding: 40px" }, [
            h(Toaster),
            props.surface === "page"
                ? [inside(), dialog("surface", true, () => text("surface-body"))]
                : props.surface === "expandable"
                  ? h(ExpandableContainer, { open: open.surface, style: open.surface ? "" : "width: 320px; height: 240px", "data-testid": "surface" }, () =>
                        h("div", { style: "background: var(--card); height: 100%; padding: 80px" }, [body()]),
                    )
                  : dialog("surface", props.surface !== "dialog-beside", body, props.surface === "sheet" ? SheetContent : undefined),
        ]);
    },
});

export function mount(surface: Surface, kind: Part): void {
    createApp(Page, { surface, kind }).mount(document.body.appendChild(document.createElement("div")));
}
export const say = () => toast({ title: "Saved", description: "A toast", duration: 60_000 } as never);

/** Whether the middle of the last element `selector` names lies within the open surface. */
export function over(selector: string): boolean {
    const [part, under] = [[...document.querySelectorAll(selector)].at(-1), document.querySelector('[data-testid="surface"]')].map(
        (el) => el?.getBoundingClientRect(),
    );
    if (!part || !under) return false;
    const [x, y] = [part.x + part.width / 2, part.y + part.height / 2];
    return x > under.left && x < under.right && y > under.top && y < under.bottom;
}

/**
 * What is painted on top at the middle of the last element `selector` names. An open list turns
 * the pointer off on the Dialog under it, and `elementFromPoint` passes over what takes no
 * pointer, so it names the list even where the Dialog is drawn over it: every element takes the
 * pointer for the length of the read, but for the clear boxes the overlays are drawn in.
 */
export function onTop(selector: string): string {
    const el = [...document.querySelectorAll<HTMLElement>(selector)].at(-1);
    if (!el) return "absent";
    const style = document.head.appendChild(document.createElement("style"));
    style.textContent = ":not([popover]), *::before { pointer-events: auto !important; }";
    const inert = [...document.querySelectorAll("[inert]")];
    for (const node of inert) node.removeAttribute("inert");
    const box = el.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    for (const node of inert) node.setAttribute("inert", "");
    style.remove();
    if (hit && el.contains(hit)) return "itself";
    const over = hit?.closest<HTMLElement>("[data-testid], [data-slot]");
    return over?.dataset.testid ?? over?.dataset.slot ?? hit?.tagName ?? "nothing";
}
