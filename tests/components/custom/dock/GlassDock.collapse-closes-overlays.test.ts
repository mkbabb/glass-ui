// 10.1.1 · O-102 (3) — when the dock collapses, the dropdowns and popovers its seats
// opened close with it, through the dock's own API: the collapse edge on the dock
// context is the one path, and each overlay states only how it closes.
//
// RED on 10.1.0: the context published no posture, nothing listened for the collapse,
// and a menu opened from a seat stayed open over the collapsed dock.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@glass/components/menu";
import { Popover, PopoverContent } from "@glass/components/popover";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@glass/components/tooltip";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@glass/components/select";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
});

async function settle() {
    for (let i = 0; i < 4; i++) await nextTick();
}

/** Reka mounts portalled content a task after the open flips. */
async function settleOpen() {
    await settle();
    await new Promise((resolve) => setTimeout(resolve, 30));
}

/** `portal`: mount reka's portals for real, for the tests that read the open content
 *  (the Select listbox, the menu's items). The state-only tests keep the stub. */
function mountDock(portal = false) {
    const dock = ref<InstanceType<typeof GlassDock> | null>(null);
    const menuOpen = ref(false);
    const popOpen = ref(false);
    const selectOpen = ref(false);
    const Host = defineComponent(() => () =>
        h(GlassDock, { ref: dock, collapse: "open" }, () => [
            h(
                DropdownMenu,
                {
                    modal: false,
                    open: menuOpen.value,
                    "onUpdate:open": (v: boolean) => (menuOpen.value = v),
                },
                () => [
                    h(DockTrigger, { for: "dropdown", "aria-label": "Menu" }, () => "M"),
                    h(DropdownMenuContent, {}, () => [h(DropdownMenuItem, {}, () => "One")]),
                ],
            ),
            h(
                Popover,
                { open: popOpen.value, "onUpdate:open": (v: boolean) => (popOpen.value = v) },
                () => [
                    h(DockTrigger, { for: "popover", "aria-label": "Pop" }, () => "P"),
                    h(PopoverContent, { "aria-label": "Pop" }, () => "panel"),
                ],
            ),
            h(
                Select,
                {
                    modelValue: "a",
                    open: selectOpen.value,
                    "onUpdate:open": (v: boolean) => (selectOpen.value = v),
                },
                () => [
                    h(SelectTrigger, { "aria-label": "Pick" }, () => h(SelectValue)),
                    h(SelectContent, {}, () => [
                        h(SelectItem, { value: "a" }, () => "A"),
                        h(SelectItem, { value: "b" }, () => "B"),
                    ]),
                ],
            ),
        ]),
    );
    const wrapper = mount(Host, {
        attachTo: document.body,
        ...(portal ? { global: { stubs: { teleport: false } } } : {}),
    });
    mounted.push(wrapper);
    return { dock, menuOpen, popOpen, selectOpen };
}

describe("GlassDock — the collapse closes what its seats opened", () => {
    it("a dropdown opened from a seat closes on collapse()", async () => {
        const { dock, menuOpen } = mountDock();
        await settle();
        menuOpen.value = true;
        await settle();
        expect(dock.value!.expanded).toBe(true);
        expect(menuOpen.value).toBe(true);

        dock.value!.collapse();
        await settle();
        expect(menuOpen.value).toBe(false);
    });

    it("a popover opened from a seat closes on collapse()", async () => {
        const { dock, popOpen } = mountDock();
        await settle();
        popOpen.value = true;
        await settle();
        expect(popOpen.value).toBe(true);

        dock.value!.collapse();
        await settle();
        expect(popOpen.value).toBe(false);
    });

    it("an expand opens nothing back, and an open overlay on an expanded dock stays open", async () => {
        const { dock, popOpen } = mountDock();
        await settle();
        popOpen.value = true;
        await settle();
        dock.value!.expand();
        await settle();
        expect(popOpen.value).toBe(true);
        dock.value!.collapse();
        await settle();
        dock.value!.expand();
        await settle();
        expect(popOpen.value).toBe(false);
    });

    // A Select is a dropdown (O-102 (3) names dropdowns). RED before SelectContent took
    // the participation's `close`: the listbox stayed open over the collapsed dock.
    it("a select opened from a seat closes on collapse()", async () => {
        const { dock, selectOpen } = mountDock(true);
        await settle();
        selectOpen.value = true;
        await settleOpen();
        expect(document.querySelector('[data-slot="select-content"]')).not.toBeNull();

        dock.value!.collapse();
        await settle();
        expect(selectOpen.value).toBe(false);
    });

    // Focus held in an overlay a seat opened lands on the summary, not on <body>. The
    // engine half (an inert trigger refuses the overlay's own focus return) is the
    // engine witness's; here the collapse edge is read before any later focus return.
    // RED before the collapse took focus: the closed menu's item left focus on <body>.
    it("a collapse with focus inside a seat's menu hands focus to the summary", async () => {
        const { dock, menuOpen } = mountDock(true);
        await settle();
        menuOpen.value = true;
        await settleOpen();
        const item = document.querySelector<HTMLElement>('[role="menuitem"]');
        expect(item).not.toBeNull();
        item!.focus();
        expect(document.activeElement).toBe(item);

        dock.value!.collapse();
        await settle();
        expect(menuOpen.value).toBe(false);
        const summary = document.querySelector(".dock-layer--summary");
        expect(document.activeElement).toBe(summary);
    });

    // A `#persistent` control stays painted and live when the dock collapses, so what it
    // opened is not the collapse's to close, and focus inside it is not the dock's to
    // move (critic-3 D-1). RED on the first 10.1.1 bytes: the collapse closed every
    // participating overlay whatever region its trigger sat in, and took focus to the
    // summary; the popover's own focus return to its live trigger then re-expanded the
    // dock.
    it("a popover opened from #persistent stays open, and keeps focus, through a collapse", async () => {
        const dock = ref<InstanceType<typeof GlassDock> | null>(null);
        const popOpen = ref(false);
        const Host = defineComponent(() => () =>
            h(GlassDock, { ref: dock, collapse: "open" }, {
                persistent: () =>
                    h(
                        Popover,
                        { open: popOpen.value, "onUpdate:open": (v: boolean) => (popOpen.value = v) },
                        () => [
                            h(DockTrigger, { for: "popover", "aria-label": "Pin" }, () => "P"),
                            h(PopoverContent, { "aria-label": "Pin" }, () =>
                                h("input", { "data-witness": "pinned-input" }),
                            ),
                        ],
                    ),
                default: () => [h(DockControl, { "aria-label": "Seat" }, () => "S")],
            }),
        );
        mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
        await settle();
        popOpen.value = true;
        await settleOpen();
        const content = document.querySelector('[data-slot="popover-content"]');
        expect(content).not.toBeNull();
        expect(content!.hasAttribute("data-glass-dock-face")).toBe(false);
        const input = document.querySelector<HTMLElement>('[data-witness="pinned-input"]')!;
        input.focus();
        expect(document.activeElement).toBe(input);

        dock.value!.collapse();
        await settle();
        expect(dock.value!.expanded).toBe(false);
        expect(popOpen.value).toBe(true);
        expect(document.activeElement).toBe(input);
    });

    // 11.1.2: `#collapsed` is the face the expand takes away, so what it opened
    // closes on the expand. RED on 11.1.1: nothing closed an overlay opened from the
    // collapsed face, and a tooltip passed no close at all, so keyframes' seal kept its
    // tooltip open through a hover open (Playwright WebKit).
    it("a popover opened from #collapsed closes on expand()", async () => {
        const dock = ref<InstanceType<typeof GlassDock> | null>(null);
        const popOpen = ref(false);
        const Host = defineComponent(() => () =>
            h(GlassDock, { ref: dock, collapse: "closed" }, {
                default: () => [h(DockControl, { "aria-label": "Seat" }, () => "S")],
                collapsed: () =>
                    h(
                        Popover,
                        { open: popOpen.value, "onUpdate:open": (v: boolean) => (popOpen.value = v) },
                        () => [
                            h(DockTrigger, { for: "popover", "aria-label": "Seal" }, () => "S"),
                            h(PopoverContent, { "aria-label": "Seal" }, () => "panel"),
                        ],
                    ),
            }),
        );
        mounted.push(mount(Host, { attachTo: document.body }));
        await settle();
        popOpen.value = true;
        await settle();
        expect(dock.value!.expanded).toBe(false);
        expect(popOpen.value).toBe(true);

        dock.value!.expand();
        await settle();
        expect(dock.value!.expanded).toBe(true);
        expect(popOpen.value).toBe(false);
    });

    it("a tooltip closes on the edge that hides its trigger: #collapsed on expand(), a seat on collapse()", async () => {
        const dock = ref<InstanceType<typeof GlassDock> | null>(null);
        const sealTip = ref(false);
        const seatTip = ref(false);
        const tip = (open: typeof sealTip, label: string) =>
            h(
                Tooltip,
                { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) },
                () => [
                    h(TooltipTrigger, { asChild: true }, () => h(DockControl, { "aria-label": label }, () => label)),
                    h(TooltipContent, {}, () => label),
                ],
            );
        const Host = defineComponent(() => () =>
            h(TooltipProvider, { delayDuration: 0 }, () =>
                h(GlassDock, { ref: dock, collapse: "closed" }, {
                    default: () => [tip(seatTip, "Seat")],
                    collapsed: () => tip(sealTip, "Seal"),
                }),
            ),
        );
        mounted.push(mount(Host, { attachTo: document.body }));
        await settle();
        sealTip.value = true;
        await settle();
        expect(sealTip.value).toBe(true);

        dock.value!.expand();
        await settle();
        expect(sealTip.value).toBe(false);

        seatTip.value = true;
        await settle();
        expect(seatTip.value).toBe(true);
        dock.value!.collapse();
        await settle();
        expect(seatTip.value).toBe(false);
    });
});
