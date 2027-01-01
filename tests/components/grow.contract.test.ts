import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Popover, PopoverContent } from "@glass/components/popover";
import { Select, SelectContent, SelectItem } from "@glass/components/select";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { growPlacement, lenderOf } from "@glass/components/_shared/overlay/grow";

const Bare = defineComponent((_: { collapse?: boolean }, { slots }) => () => h("div", slots.default?.()), { props: ["collapse"] });
let opens: () => void;
let closes = 0;
const page = (grow: boolean | undefined, kind: "popover" | "dropdown", more = false, docked = true) =>
    defineComponent({
        setup: () => {
            const isOpen = ref(false);
            opens = () => (isOpen.value = true);
            return () => h(docked ? (GlassDock as never) : Bare, { collapse: false }, () => [
                more ? h(DockControl, { "aria-label": "Find" }) : null,
                kind === "popover"
                    ? h(Popover, { open: isOpen.value, ...(grow === undefined ? {} : { grow }) }, () => [
                          h(DockTrigger, { for: "popover", "aria-label": "Menu" }, () => "M"),
                          h(PopoverContent, { ariaLabel: "Menu", class: "site" }, () => h("button", "Close")),
                      ])
                    : h(DropdownMenu, { open: isOpen.value, "onUpdate:open": (on: boolean) => void (on || closes++), ...(grow === undefined ? {} : { grow }) }, () => [
                          h(DockTrigger, { for: "dropdown", "aria-label": "Menu" }, () => "M"),
                          h(DropdownMenuContent, { class: "site" }, () => h(DropdownMenuItem, () => "Print")),
                      ]),
            ]);
        },
    });
const open = async (...x: Parameters<typeof page>) => {
    const w = mount(page(...x), { attachTo: document.body, global: { stubs: { teleport: false } } });
    await nextTick();
    opens();
    await flushPromises();
    await new Promise((r) => setTimeout(r, 60));
    return w;
};
afterEach(() => document.body.replaceChildren());

describe("a plate that grows from what was pressed", () => {
    it.each(["popover", "dropdown"] as const)("a %s in a dock grows with nothing written", async (kind) => {
        const w = await open(undefined, kind);
        expect(document.querySelector(".grow-plate")).not.toBeNull();
        w.unmount();
    });

    it("grows from the box it is placed against where that stands in the trigger's dock, and nowhere else", async () => {
        const isOpen = ref(false);
        const away = document.body.appendChild(document.createElement("div"));
        // A site reads its trigger once it is there, and gives it to the content in the next render.
        const at = (name: string) => (there.value ? document.querySelector(`.dock-trigger[aria-label="${name}"]`)! : undefined);
        const there = ref(false);
        const w = mount(
            defineComponent(() => () => h(GlassDock, { collapse: false }, () => [
                h(DropdownMenu, { open: isOpen.value }, () => [
                    h(DockTrigger, { for: "dropdown", "aria-label": "Menu" }, () => "M"),
                    h(DropdownMenuContent, { reference: at("Menu") }, () => h(DropdownMenuItem, () => "Print")),
                ]),
                h(Popover, { open: isOpen.value }, () => [h(DockTrigger, { for: "popover", "aria-label": "Far" }, () => "F"), h(PopoverContent, { ariaLabel: "Far", reference: away }, () => "Far")]),
                h(Select, { open: isOpen.value }, () => [h(DockTrigger, { for: "select", "aria-label": "Unit" }, () => "s"), h(SelectContent, { reference: at("Unit") }, () => h(SelectItem, { value: "s" }, () => "s"))]),
            ])),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        there.value = true;
        await nextTick();
        isOpen.value = true;
        await flushPromises();
        const grows = (slot: string) => document.querySelector(`[data-slot="${slot}"]`)!.classList.contains("grow-surface");
        expect([grows("menu-content"), grows("select-content"), grows("popover-content")]).toEqual([true, true, false]);
        expect(document.querySelector(".grow-head")!.textContent).toBe("Menu");
        w.unmount();
    });

    it.each([
        ["popover", false, true],
        ["dropdown", false, true],
        ["popover", undefined, false],
        ["dropdown", undefined, false],
    ] as const)("a %s with `grow` %s, in a dock: %s, keeps its one box", async (kind, grow, docked) => {
        const w = await open(grow, kind, false, docked);
        const slot = kind === "popover" ? "popover-content" : "menu-content";
        const content = document.querySelector(`[data-slot="${slot}"]`)!;
        expect(content.classList.contains("site")).toBe(true);
        expect(content.classList.contains("glass-reveal")).toBe(true);
        expect(document.querySelector(".grow-plate")).toBeNull();
        w.unmount();
    });

    it.each([
        ["popover", "dialog"],
        ["dropdown", "menu"],
    ] as const)("a growing %s keeps its role and slot on the content, and the site's class on the box inside", async (kind, role) => {
        const w = await open(true, kind);
        const content = document.querySelector(".grow-surface")!;
        expect(content.getAttribute("role")).toBe(role);
        expect(content.getAttribute("data-slot")).toBe(kind === "popover" ? "popover-content" : "menu-content");
        expect(content.classList.contains("site")).toBe(false);
        const body = content.querySelector("[data-grow-body]")!;
        expect(body.classList.contains("site")).toBe(true);
        expect(body.classList.contains("glass-reveal")).toBe(false);
        for (const el of content.querySelectorAll(".grow-plate, .grow-glass, .grow-wash, .grow-edge, [data-grow-body]")) {
            expect(el.hasAttribute("role")).toBe(false);
            expect(el.hasAttribute("tabindex")).toBe(false);
            expect(el.hasAttribute("aria-label")).toBe(false);
        }
        w.unmount();
    });

    it("does not pick with the release of the press that opened it", async () => {
        const w = await open(true, "dropdown");
        const item = document.querySelector<HTMLElement>('[role="menuitem"]')!;
        let picks = 0;
        item.addEventListener("click", () => picks++);
        const click = () => item.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));
        click();
        expect(picks).toBe(0);
        // Nor does one on the same spot in the first half second (second-press.browser.test.ts).
        await new Promise((r) => setTimeout(r, 500));
        item.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
        click();
        expect(picks).toBe(1);
        w.unmount();
    });

    it("keeps the button's own place in a menu, and a press there closes it", async () => {
        const w = await open(true, "dropdown");
        const head = document.querySelector<HTMLElement>(".grow-head")!;
        expect(head.textContent).toBe("Menu");
        expect(head.getAttribute("aria-hidden")).toBe("true");
        expect(head.querySelector("[role], [tabindex], button")).toBeNull();
        head.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
        head.click();
        await flushPromises();
        expect(closes).toBe(1);
        w.unmount();
        const panel = await open(true, "popover");
        expect(document.querySelector(".grow-head")).toBeNull();
        panel.unmount();
    });

    it("draws the head as it stands before the trip is measured", async () => {
        const box = Element.prototype.getBoundingClientRect;
        const show = Element.prototype.removeAttribute;
        // The button at the plate's start: the close goes there, and the plate is narrower for it.
        Element.prototype.getBoundingClientRect = function () {
            return new DOMRect(0, 0, this.matches(".grow-plate") ? 150 : 40, this.matches(".grow-plate") ? 200 : 40);
        };
        let first: string | undefined;
        Element.prototype.removeAttribute = function (name) {
            if (name === "data-waits") first ??= this.querySelector<HTMLElement>(".grow-head")!.dataset.close;
            show.call(this, name);
        };
        const isOpen = ref(false);
        const grown = defineComponent(() => () => h(DropdownMenu, { open: isOpen.value, grow: true }, () => [
            h(DockTrigger, { for: "dropdown", "aria-label": "Tools" }, () => h("svg")),
            h(DropdownMenuContent, () => h(DropdownMenuItem, () => "Print")),
        ]));
        try {
            const w = mount(grown, { attachTo: document.body, global: { stubs: { teleport: false } } });
            await nextTick();
            isOpen.value = true;
            await flushPromises();
            await new Promise((r) => setTimeout(r, 60));
            expect(first).toBe("start");
            w.unmount();
        } finally {
            Object.assign(Element.prototype, { getBoundingClientRect: box, removeAttribute: show });
        }
    });

    it("writes no `grow` attribute", async () => {
        const w = await open(true, "popover");
        expect(document.querySelector("[grow]")).toBeNull();
        w.unmount();
    });

    it("takes a dock's glass only when the trigger is its one control", async () => {
        const box = new DOMRect(300, 16, 60, 60);
        Element.prototype.getClientRects = () => [box] as unknown as DOMRectList;
        const one = await open(undefined, "popover");
        const alone = lenderOf(document.querySelector<HTMLElement>(".dock-trigger")!);
        expect(alone.el.classList.contains("glass-dock")).toBe(true);
        expect(alone.glass).not.toBeNull();
        // Its end is round whether or not its glass says so with a `border-radius`.
        expect(alone.corner).toBeGreaterThanOrEqual(16);
        expect(alone.own).toBe(Math.min(alone.box.width, alone.box.height) / 2);
        one.unmount();
        const two = await open(undefined, "popover", true);
        const among = lenderOf(document.querySelector<HTMLElement>(".dock-trigger")!);
        expect(among.el.classList.contains("dock-trigger")).toBe(true);
        expect(among.glass).toBeNull();
        two.unmount();
    });

    it("takes the new theme's colours while it is open", async () => {
        const w = await open(true, "popover");
        const [tell, wash] = [".grow-tell", ".grow-wash"].map((c) => document.querySelector<HTMLElement>(c)!);
        for (const ground of ["rgb(10, 20, 30)", "rgb(240, 230, 220)"]) {
            tell!.style.backgroundColor = ground;
            tell!.dispatchEvent(new Event("transitionrun", { bubbles: true }));
            expect(wash!.style.backgroundColor).toBe(ground);
        }
        // A theme on the root is read in the task that writes it, so the glass turns with the words.
        tell!.style.backgroundColor = "rgb(1, 2, 3)";
        document.documentElement.classList.toggle("dark");
        await Promise.resolve();
        expect(wash!.style.backgroundColor).toBe("rgb(1, 2, 3)");
        document.documentElement.classList.toggle("dark");
        w.unmount();
    });

    it("lays the plate over its lender, and keeps the lender's own distance from the window up to 16 px", () => {
        const lender = { el: document.body, glass: null, own: 28, corner: 28, box: new DOMRect(8, 20, 60, 50) };
        const down = growPlacement(lender, "bottom");
        expect(down.sideOffset).toBe(-50);
        expect(down.alignOffset).toBe(0);
        expect(down.collisionPadding.left).toBe(8);
        expect(down.collisionPadding.top).toBe(16);
        expect(growPlacement(lender, "right").sideOffset).toBe(-60);
    });
});
