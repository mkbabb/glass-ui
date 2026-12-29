// The overlay contract, one case a role: where it stands, what closes it, and the box its
// portal goes to (`_shared/overlay/contract.ts`, `layer.ts`). Paint, the top layer and the
// frames are the browser's to show.
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref, type Ref, type VNode } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OVERLAY_EDGE, OVERLAYS } from "@glass/components/_shared/overlay";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Dialog, DialogContent, DialogTrigger } from "@glass/components/dialog";
import { ExpandableContainer } from "@glass/components/expandable-container";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { registerShortcut } from "@glass/composables/keyboard";

type Open = Ref<boolean>;
const bind = (open: Open) => ({
    open: open.value,
    "onUpdate:open": (value: boolean) => void (open.value = value),
});
const button = (text: string) => h("button", { type: "button" }, text);

const SURFACES: Record<string, { z: string; slot: string; draw: (open: Open) => VNode }> = {
    hint: {
        z: "--z-tooltip",
        slot: "tooltip-content",
        draw: (open) =>
            h(TooltipProvider, null, () =>
                h(Tooltip, bind(open), () => [
                    h(TooltipTrigger, { asChild: true }, () => button("t")),
                    h(TooltipContent, null, () => "A hint"),
                ]),
            ),
    },
    menu: {
        z: "--z-popover",
        slot: "menu-content",
        draw: (open) =>
            h(DropdownMenu, bind(open), () => [
                h(DropdownMenuTrigger, { asChild: true }, () => button("t")),
                h(DropdownMenuContent, null, () => h(DropdownMenuItem, null, () => "One")),
            ]),
    },
    listbox: {
        z: "--z-popover",
        slot: "select-content",
        draw: (open) =>
            h(Select, bind(open), () => [
                h(SelectTrigger, { "aria-label": "t" }, () => "t"),
                h(SelectContent, null, () => h(SelectItem, { value: "a" }, () => "One")),
            ]),
    },
    panel: {
        z: "--z-popover",
        slot: "popover-content",
        draw: (open) =>
            h(Popover, bind(open), () => [
                h(PopoverTrigger, { asChild: true }, () => button("t")),
                h(PopoverContent, { ariaLabel: "A panel" }, () => button("in")),
            ]),
    },
    dialog: {
        z: "--z-modal",
        slot: "dialog-content",
        draw: (open) =>
            h(Dialog, bind(open), () => h(DialogContent, { ariaLabel: "A dialog" }, () => button("in"))),
    },
    sheet: {
        z: "--z-modal",
        slot: "sheet-content",
        draw: (open) =>
            h(Dialog, bind(open), () => h(SheetContent, { ariaLabel: "A sheet" }, () => button("in"))),
    },
};

const mounted: VueWrapper[] = [];
const cleanups: (() => void)[] = [];
function put(draw: () => VNode | VNode[], attachTo: Element = document.body) {
    const wrapper = mount(defineComponent(() => draw), {
        attachTo,
        global: { stubs: { teleport: false } },
    });
    mounted.push(wrapper);
    return wrapper;
}
const settle = async () => {
    for (let i = 0; i < 6; i++) await nextTick();
};
const surface = (slot: string) => document.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
function escape(at: EventTarget = document.activeElement ?? document.body): KeyboardEvent {
    const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    at.dispatchEvent(event);
    return event;
}
/** The page's own Escape shortcut. */
function pageShortcut() {
    const heard = vi.fn();
    cleanups.push(registerShortcut("Escape", heard, { allowInInput: true }));
    return heard;
}

beforeEach(() => {
    document.body.innerHTML = "";
});
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    for (const undo of cleanups.splice(0)) undo();
});

describe("the contract", () => {
    it("stands a hint over a modal, and a modal over a menu", () => {
        expect(OVERLAY_EDGE).toBe(16);
        expect(OVERLAYS.hint.z).toBe("--z-tooltip");
        expect(OVERLAYS.menu.z).toBe("--z-popover");
        expect(OVERLAYS.panel.z).toBe("--z-popover");
        for (const role of ["dialog", "sheet", "figure"] as const)
            expect(OVERLAYS[role].z).toBe("--z-modal");
    });

    it("gives every anchored role a gap from a token, and no other role one", () => {
        expect(OVERLAYS.hint.gap).toBe("--overlay-side-offset-hint");
        expect(OVERLAYS.menu.gap).toBe("--overlay-side-offset");
        expect(OVERLAYS.panel.gap).toBe("--overlay-side-offset");
        for (const role of ["dialog", "sheet", "figure"] as const)
            expect(OVERLAYS[role].gap).toBeUndefined();
    });
});

describe.each(Object.entries(SURFACES))("%s", (name, { z, slot, draw }) => {
    const anchored = !["dialog", "sheet"].includes(name);

    it("stands on its rung", async () => {
        const open = ref(true);
        put(() => draw(open));
        await settle();
        const el = surface(slot)!;
        if (anchored) expect(el.style.getPropertyValue("--overlay-z")).toBe(`var(${z})`);
        else {
            expect(el.closest<HTMLElement>("[data-overlay-host]")!.style.zIndex).toContain(z);
        }
    });

    it("takes one Escape, marks it, and leaves the next to the page", async () => {
        const heard = pageShortcut();
        const open = ref(true);
        put(() => draw(open));
        await settle();
        expect(escape().defaultPrevented).toBe(true);
        expect(open.value).toBe(false);
        expect(heard).not.toHaveBeenCalled();
        await settle();
        expect(escape(document.body).defaultPrevented).toBe(false);
        expect(heard).toHaveBeenCalledTimes(1);
    });

    it("goes into the native modal dialog it is opened from", async () => {
        const native = document.createElement("dialog");
        document.body.append(native);
        // jsdom has no top layer: the dialog says it is modal.
        const matches = native.matches.bind(native);
        native.matches = ((selector: string) =>
            selector === ":modal" || matches(selector)) as typeof native.matches;
        put(() => draw(ref(true)), native);
        await settle();
        expect(native.contains(surface(slot))).toBe(true);
    });

    if (anchored) {
        it("goes into an enlarged ExpandableContainer round its trigger, and steps above it", async () => {
            put(() => h(ExpandableContainer, { open: true }, () => draw(ref(true))));
            await settle();
            const el = surface(slot)!;
            expect(document.querySelector(".expandable-container")!.contains(el)).toBe(true);
            expect(el.style.getPropertyValue("--overlay-z")).toMatch(/\+ 1\)\)$/);
        });

        it("goes to the page's own target otherwise", async () => {
            put(() => draw(ref(true)));
            await settle();
            expect(surface(slot)!.closest("[data-overlay-host]")).toBeNull();
        });
    }
});

describe("figure", () => {
    const figure = (open: Open, inner?: () => VNode) =>
        h(ExpandableContainer, bind(open), () => inner?.() ?? "content");

    it("takes one Escape and leaves the next to the page", async () => {
        const heard = pageShortcut();
        const open = ref(true);
        put(() => figure(open));
        await settle();
        expect(escape(document.querySelector(".expandable-container")!).defaultPrevented).toBe(true);
        expect(open.value).toBe(false);
        await settle();
        escape(document.body);
        expect(heard).toHaveBeenCalledTimes(1);
    });

    it("leaves a key pressed in a surface it does not hold", async () => {
        const open = ref(true);
        const other = document.createElement("button");
        document.body.append(other);
        put(() => figure(open));
        await settle();
        expect(escape(other).defaultPrevented).toBe(false);
        expect(open.value).toBe(true);
    });

    it("closes after the menu opened from it, one key each", async () => {
        const [open, menu] = [ref(true), ref(false)];
        put(() => figure(open, () => SURFACES.menu!.draw(menu)));
        await settle();
        menu.value = true;
        await settle();
        escape();
        expect([open.value, menu.value]).toEqual([true, false]);
        await settle();
        escape(document.querySelector(".expandable-container")!);
        expect(open.value).toBe(false);
    });
});

describe("a modal over the page", () => {
    it("rests the page's shortcuts while it is open, and wakes them after", async () => {
        const heard = vi.fn();
        cleanups.push(registerShortcut("k", heard, { allowInInput: true }));
        const press = () =>
            document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "k", bubbles: true }));
        const open = ref(true);
        put(() => SURFACES.dialog!.draw(open));
        await settle();
        press();
        expect(heard).not.toHaveBeenCalled();
        open.value = false;
        await settle();
        press();
        expect(heard).toHaveBeenCalledTimes(1);
    });

    it("keeps the key when it is locked, and stays", async () => {
        const heard = pageShortcut();
        const open = ref(true);
        put(() =>
            h(Dialog, bind(open), () => h(DialogContent, { ariaLabel: "A gate", dismiss: "locked" })),
        );
        await settle();
        expect(escape().defaultPrevented).toBe(true);
        expect(open.value).toBe(true);
        expect(heard).not.toHaveBeenCalled();
    });

    it("asks the site's escapeKeyDown once", async () => {
        const asked = vi.fn((event: KeyboardEvent) => event.preventDefault());
        const open = ref(true);
        put(() =>
            h(Dialog, bind(open), () =>
                h(DialogContent, { ariaLabel: "Kept", onEscapeKeyDown: asked }),
            ),
        );
        await settle();
        escape();
        expect(asked).toHaveBeenCalledTimes(1);
        expect(open.value).toBe(true);
    });

    it("holds what opens inside it", async () => {
        put(() =>
            h(Dialog, { open: true }, () =>
                h(DialogContent, { ariaLabel: "Outer" }, () => SURFACES.panel!.draw(ref(true))),
            ),
        );
        await settle();
        const layer = surface("dialog-content")!.closest("[data-overlay-host]")!;
        expect(layer.contains(surface("popover-content"))).toBe(true);
    });

    it("a palette marks its Escape", async () => {
        const heard = pageShortcut();
        const open = ref(true);
        put(() =>
            h(CommandDialog, bind(open), () => [
                h(CommandInput),
                h(CommandList, null, () => h(CommandItem, { value: "a" }, () => "One")),
            ]),
        );
        await settle();
        expect(escape().defaultPrevented).toBe(true);
        expect(open.value).toBe(false);
        expect(heard).not.toHaveBeenCalled();
    });
});

/** The page's own bare listener for Escape. */
function onKey(target: Document | Window, heard: (event: KeyboardEvent) => void) {
    const listener = (event: Event) => {
        if ((event as KeyboardEvent).key === "Escape") heard(event as KeyboardEvent);
    };
    target.addEventListener("keydown", listener);
    cleanups.push(() => target.removeEventListener("keydown", listener));
}
/** Has `el` answer `selector` as a browser's top layer would make it. */
function answers(el: Element, selector: string) {
    const matches = el.matches.bind(el);
    el.matches = ((asked: string) => asked === selector || matches(asked)) as typeof el.matches;
    cleanups.push(() => Reflect.deleteProperty(el, "matches"));
}

describe("the order Escape is heard in", () => {
    const dialog = (open: Open) => () => SURFACES.dialog!.draw(open);

    it.each(["before", "after"])(
        "a document listener added %s the open keeps the key by marking it",
        async (when) => {
            const open = ref(when === "after");
            const panel = vi.fn((event: KeyboardEvent) => event.preventDefault());
            put(dialog(open));
            await settle();
            onKey(document, panel);
            open.value = true;
            await settle();
            escape();
            await settle();
            expect(panel).toHaveBeenCalledTimes(1);
            expect(open.value).toBe(true);
        },
    );

    it.each(["before", "after"])(
        "a window listener added %s the open finds the key marked, a document one does not",
        async (when) => {
            const open = ref(when === "after");
            const marked: Record<string, boolean> = {};
            put(dialog(open));
            await settle();
            onKey(document, (event) => void (marked.document = event.defaultPrevented));
            onKey(window, (event) => void (marked.window = event.defaultPrevented));
            open.value = true;
            await settle();
            escape();
            expect(marked).toEqual({ document: false, window: true });
            expect(open.value).toBe(false);
        },
    );
});

it("a document listener that stops Escape keeps it from the overlay", async () => {
    const open = ref(true);
    put(() => SURFACES.dialog!.draw(open));
    await settle();
    const stop = (event: Event) => event.stopPropagation();
    document.addEventListener("keydown", stop);
    escape();
    document.removeEventListener("keydown", stop);
    expect(open.value).toBe(true);
    escape();
    expect(open.value).toBe(false);
});

describe("a press beside a live Sheet", () => {
    const live = (open: Open) =>
        h(Dialog, { ...bind(open), modal: false }, () =>
            h(SheetContent, { ariaLabel: "Live" }, () => button("in")),
        );
    const press = async (at: Element) => {
        await new Promise((done) => setTimeout(done, 5));
        at.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
        await settle();
    };
    const boxes: Record<string, (inner: () => VNode) => VNode> = {
        Dialog: (inner) =>
            h(Dialog, { open: true }, () =>
                h(DialogContent, { ariaLabel: "Outer" }, () => [h("p", { id: "at" }, "Text"), inner()]),
            ),
        "enlarged figure": (inner) =>
            h(ExpandableContainer, { open: true }, () => [h("p", { id: "at" }, "Text"), inner()]),
    };

    it.each(Object.keys(boxes))("in the %s it was opened from closes it", async (name) => {
        const open = ref(false);
        put(() => boxes[name]!(() => live(open)));
        await settle();
        open.value = true;
        await settle();
        await press(document.querySelector("#at")!);
        expect(open.value).toBe(false);
    });

    // WebKit gives a clicked button no focus: the plate round it has it as the Sheet opens.
    it.each([true, false])(
        "in the Dialog that holds the focus closes it, opened by a trigger: %s",
        async (named) => {
            const open = ref(false);
            put(() =>
                h(Dialog, { open: true }, () =>
                    h(DialogContent, { ariaLabel: "Outer" }, () => [
                        h("p", { id: "at" }, "Text"),
                        h(Dialog, { ...bind(open), modal: false }, () => [
                            named ? h(DialogTrigger, { id: "opens" }, () => "Open") : null,
                            h(SheetContent, { ariaLabel: "Live" }, () => button("in")),
                        ]),
                    ]),
                ),
            );
            await settle();
            const plate = surface("dialog-content")!;
            plate.focus();
            open.value = true;
            await settle();
            await press(document.querySelector("#at")!);
            expect(open.value).toBe(false);
            await new Promise((done) => setTimeout(done, 400));
            const back = named ? document.querySelector("#opens") : plate;
            expect(document.activeElement).toBe(back);
        },
    );

    it("in a Dialog opened after it leaves it open", async () => {
        const [open, dialog] = [ref(true), ref(false)];
        put(() => [live(open), SURFACES.dialog!.draw(dialog)]);
        await settle();
        dialog.value = true;
        await settle();
        await press(surface("dialog-content")!);
        expect([open.value, dialog.value]).toEqual([true, true]);
    });
});

describe("a live Sheet that keeps itself open on Escape", () => {
    const kept = vi.fn((event: KeyboardEvent) => event.preventDefault());
    const standing = (open: Open) =>
        h(Dialog, { ...bind(open), modal: false }, () =>
            h(SheetContent, { ariaLabel: "Standing", onEscapeKeyDown: kept }, () => button("in")),
        );
    beforeEach(() => void kept.mockClear());

    it.each(["before", "after"])(
        "leaves a key pressed beside it to a page that listened %s it opened",
        async (when) => {
            const open = ref(false);
            const marked: boolean[] = [];
            put(() => standing(open));
            if (when === "after") open.value = true;
            await settle();
            onKey(window, (event) => void marked.push(event.defaultPrevented));
            const heard = pageShortcut();
            open.value = true;
            await settle();
            expect(escape(document.body).defaultPrevented).toBe(false);
            await settle();
            expect(marked).toEqual([false]);
            expect(heard).toHaveBeenCalledTimes(1);
            expect(kept).toHaveBeenCalledTimes(1);
            expect(open.value).toBe(true);
        },
    );

    it("keeps a key pressed inside it", async () => {
        const heard = pageShortcut();
        const open = ref(true);
        put(() => standing(open));
        await settle();
        const inside = surface("sheet-content")!.querySelector("button")!;
        expect(escape(inside).defaultPrevented).toBe(true);
        expect(open.value).toBe(true);
        expect(heard).not.toHaveBeenCalled();
    });

    it("passes a key pressed beside it to the overlay under it", async () => {
        const heard = pageShortcut();
        const [open, panel] = [ref(true), ref(true)];
        put(() => SURFACES.panel!.draw(panel));
        await settle();
        put(() => standing(open));
        await settle();
        expect(escape(document.body).defaultPrevented).toBe(true);
        await settle();
        expect([open.value, panel.value]).toEqual([true, false]);
        expect(heard).not.toHaveBeenCalled();
    });
});

describe("the focus leaving for a frame", () => {
    async function intoFrame(at: Element = document.body) {
        const frame = document.createElement("iframe");
        at.append(frame);
        const active = vi.spyOn(document, "activeElement", "get").mockReturnValue(frame);
        window.dispatchEvent(new Event("blur"));
        await new Promise((done) => setTimeout(done, 20));
        active.mockRestore();
        await settle();
        return frame;
    }
    const panel = (open: Open, on: Record<string, unknown> = {}) =>
        h(Popover, bind(open), () => [
            h(PopoverTrigger, { asChild: true }, () => button("t")),
            h(PopoverContent, { ariaLabel: "A panel", ...on }, () => button("in")),
        ]);

    it("closes a panel, but not one that holds the frame", async () => {
        const open = ref(true);
        put(() => panel(open));
        await settle();
        await intoFrame(surface("popover-content")!);
        expect(open.value).toBe(true);
        await intoFrame();
        expect(open.value).toBe(false);
    });

    it.each(["onPointerDownOutside", "onInteractOutside"])(
        "asks %s once, aimed at the frame, and stays when it prevents",
        async (name) => {
            const open = ref(true);
            const targets: unknown[] = [];
            const asked = (event: CustomEvent<{ originalEvent: Event }>) => {
                targets.push(event.target, event.detail.originalEvent.target);
                event.preventDefault();
            };
            put(() => panel(open, { [name]: asked }));
            await settle();
            const frame = await intoFrame();
            expect(targets).toEqual([frame, frame]);
            expect(open.value).toBe(true);
        },
    );
});

describe("the box an overlay goes to", () => {
    const live = (open: Open) => () =>
        h(Dialog, { ...bind(open), modal: false }, () =>
            h(SheetContent, { ariaLabel: "Live" }, () => button("in")),
        );

    it("is body when the whole page is shown full screen", async () => {
        answers(document.documentElement, ":fullscreen");
        put(() => SURFACES.panel!.draw(ref(true)));
        await settle();
        expect(document.body.contains(surface("popover-content"))).toBe(true);
    });

    it("the whole page full screen, a press on it still closes a live Sheet", async () => {
        answers(document.documentElement, ":fullscreen");
        const open = ref(true);
        const page = document.createElement("p");
        document.body.append(page);
        put(live(open));
        await settle();
        await new Promise((done) => setTimeout(done, 5));
        page.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
        await settle();
        expect(open.value).toBe(false);
    });

    it.each([
        [":popover-open", false],
        [":fullscreen", true],
    ])(
        "a live Sheet opened from a box that is %s is raised over it, and drawn in it: %s",
        async (state, within) => {
            const box = document.createElement("div");
            document.body.append(box);
            answers(box, state);
            const open = ref(false);
            put(live(open), box);
            open.value = true;
            await settle();
            const el = surface("sheet-content")!;
            expect(el.closest("[data-overlay-host]")).not.toBeNull();
            expect(box.contains(el)).toBe(within);
        },
    );

    it("a Dialog in a native modal in a shadow root hides the page at each level", async () => {
        const host = document.createElement("div");
        const beside = document.createElement("p");
        document.body.append(host, beside);
        const root = host.attachShadow({ mode: "open" });
        const native = document.createElement("dialog");
        const sibling = document.createElement("p");
        root.append(native, sibling);
        answers(native, ":modal");
        const open = ref(false);
        put(() => SURFACES.dialog!.draw(open), native);
        open.value = true;
        await settle();
        expect(native.querySelector('[data-slot="dialog-content"]')).not.toBeNull();
        expect(beside.getAttribute("aria-hidden")).toBe("true");
        expect(sibling.getAttribute("aria-hidden")).toBe("true");
        expect(host.getAttribute("aria-hidden")).toBeNull();
    });
});
