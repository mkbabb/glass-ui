import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { useLeavingPopper } from "@glass/components/_shared/overlay/leaving-popper";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@glass/components/select";

// A leaving popper holds the anchor's box from the close, moved only by what a scroll
// carries, is inert while it leaves, and returns focus itself.
const frame = () => new Promise((done) => requestAnimationFrame(done));

function mountPopper(withTrigger = true) {
    const open = ref(true);
    const [scroller, content] = [document.createElement("div"), document.createElement("div")];
    const [trigger, row] = [document.createElement("button"), document.createElement("button")];
    const field = document.createElement("input");
    scroller.append(trigger);
    content.append(row);
    document.body.append(scroller, content, field);
    let at = { x: 16, y: 700 };
    trigger.getBoundingClientRect = () => new DOMRect(at.x, at.y, 120, 44);
    let leaving: ReturnType<typeof useLeavingPopper> | undefined;
    const Host = defineComponent({
        setup() {
            leaving = useLeavingPopper({
                open: () => open.value,
                anchor: () => trigger,
                trigger: () => (withTrigger ? trigger : undefined),
                content: () => content,
            });
            return () => h("div");
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return {
        ...{ open, leaving: leaving!, trigger, row, field, content, scroller },
        // reka's close-auto-focus at the unmount; `prevented` as a consumer's listener.
        unmount: (prevented = false) => {
            const event = new Event("unmount", { cancelable: true });
            if (prevented) event.preventDefault();
            leaving!.closeAutoFocus(event);
            return event;
        },
        place: (x: number, y: number) => (at = { x, y }),
        scroll: (from: Element = scroller) => from.dispatchEvent(new Event("scroll")),
        held: () => leaving!.reference.value!.getBoundingClientRect(),
        done: () => {
            wrapper.unmount();
            [scroller, content, field].forEach((el) => el.remove());
        },
    };
}

describe("useLeavingPopper", () => {
    it("holds the anchor's box from the close, moved only by what a scroll carries", async () => {
        const p = mountPopper();
        expect(p.leaving.reference.value).toBe(p.trigger);
        expect(p.leaving.inert.value).toBeUndefined();

        p.open.value = false;
        await nextTick();
        expect(p.leaving.inert.value).toBe("");
        const held = p.leaving.reference.value!;
        expect("contextElement" in held && held.contextElement).toBe(p.trigger);
        // A scroll that leaves the trigger where it is (a sticky bar, a fixed dock).
        p.scroll();
        expect(p.held()).toMatchObject({ x: 16, y: 700 });
        // A scroll that carries it.
        p.place(16, 580);
        p.scroll();
        expect(p.held()).toMatchObject({ x: 16, y: 580 });
        // A re-lay, taken in at the next frame; a later scroll carries only itself.
        p.place(46, 580);
        await frame();
        p.place(46, 460);
        p.scroll();
        expect(p.held()).toMatchObject({ x: 16, y: 460 });
        // A re-lay, then a scroll of a box the trigger is not in, in the same frame.
        p.place(76, 400);
        p.scroll(p.field);
        expect(p.held()).toMatchObject({ x: 16, y: 460 });
        // Once the content has gone, the next frame lets the box go.
        p.content.remove();
        await frame();
        expect(p.leaving.reference.value).toBe(p.trigger);
        p.done();
    });

    it("takes no re-lay in while a box holding the trigger has scrolled unreported", async () => {
        const p = mountPopper();
        p.open.value = false;
        await nextTick();
        // A re-lay, then a scroll in the next frame, either side of that frame's read.
        p.place(46, 700);
        await frame();
        p.place(46, 580);
        p.scroller.scrollTop = 120;
        await frame();
        p.scroll();
        expect(p.held()).toMatchObject({ x: 16, y: 580 });
        p.place(76, 580);
        await frame();
        p.place(76, 460);
        p.scroller.scrollTop = 240;
        p.scroll();
        expect(p.held()).toMatchObject({ x: 16, y: 460 });
        p.done();
    });

    it("glides the held box back to the trigger on a reopen", async () => {
        const p = mountPopper();
        p.open.value = false;
        await nextTick();
        p.place(46, 700);
        await frame();
        p.open.value = true;
        await nextTick();
        const xs: number[] = [];
        while (p.leaving.reference.value !== p.trigger && xs.length < 30) {
            xs.push(p.held().x);
            await frame();
        }
        expect(xs[0]).toBe(16);
        expect(xs.length).toBeGreaterThan(3);
        expect(xs.every((x, i) => i === 0 || (x > xs[i - 1] && xs[i] - xs[i - 1] <= 10))).toBe(true);
        expect(p.leaving.reference.value).toBe(p.trigger);
        p.done();
    });

    it("hands focus to the trigger at the close and back on a reopen", async () => {
        const p = mountPopper();
        p.row.focus();
        p.open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(p.trigger);

        p.open.value = true;
        await nextTick();
        expect(document.activeElement).toBe(p.row);
        p.done();
    });

    it("counts focus in a sub-menu's plate opened from the content as in it", async () => {
        const p = mountPopper();
        const [plate, row] = [document.createElement("div"), document.createElement("button")];
        plate.dataset.slot = "menu-sub-content";
        plate.setAttribute("aria-labelledby", (p.row.id = "lp-export"));
        plate.append(row);
        document.body.append(plate);
        row.focus();
        p.open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(p.trigger);
        // A reopen puts focus on the row the sub-menu opened from.
        p.open.value = true;
        await nextTick();
        expect(document.activeElement).toBe(p.row);
        // At the unmount, focus left in the sub-menu goes to the trigger.
        p.open.value = false;
        await nextTick();
        row.focus();
        expect(p.unmount().defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(p.trigger);
        plate.remove();
        p.done();
    });

    it("lifts reka's hide from the trigger's line as focus goes there, and puts it back on a reopen", async () => {
        const p = mountPopper();
        const page = document.createElement("div");
        document.body.append(page);
        for (const el of [p.scroller, page]) {
            el.setAttribute("aria-hidden", "true");
            el.setAttribute("data-aria-hidden", "true");
        }
        p.row.focus();
        p.open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(p.trigger);
        expect(p.scroller.hasAttribute("aria-hidden")).toBe(false);
        // Only the trigger's line: the rest of the page stays hidden until reka lets it go.
        expect(page.getAttribute("aria-hidden")).toBe("true");

        p.open.value = true;
        await nextTick();
        expect(p.scroller.getAttribute("aria-hidden")).toBe("true");
        expect(document.activeElement).toBe(p.row);
        page.remove();
        p.done();
    });

    it("with no trigger, hands focus back to where it was at the open", async () => {
        const p = mountPopper(false);
        p.open.value = false;
        await nextTick();
        p.field.focus();
        p.open.value = true;
        await nextTick();
        p.row.focus();
        p.open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(p.field);
        p.done();
    });

    it("leaves focus where a press outside a live page puts it, for that close", async () => {
        const p = mountPopper();
        p.row.focus();
        p.leaving.outside(new Event("interact-outside"));
        p.open.value = false;
        await nextTick();
        expect(p.unmount().defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(p.row);

        p.open.value = true;
        await nextTick();
        p.open.value = false;
        await nextTick();
        expect(document.activeElement).toBe(p.trigger);
        p.done();
    });

    it("counts a press whose path holds its trigger as the trigger's own", () => {
        const p = mountPopper();
        // reka's outside event. The path runs through every shadow root, where the
        // target reka reads is the outermost host (trigger-press.browser.test.ts).
        const press = (path: EventTarget[]) =>
            new CustomEvent("interact-outside", {
                cancelable: true,
                detail: { originalEvent: { composedPath: () => path } },
            });
        const own = press([p.trigger, p.scroller, document.body]);
        p.leaving.outside(own);
        expect(own.defaultPrevented).toBe(true);
        const beside = press([p.field, document.body]);
        p.leaving.outside(beside);
        expect(beside.defaultPrevented).toBe(false);
        p.done();
    });

    it("returns focus left nowhere at the unmount, and keeps focus the reader moved", async () => {
        const p = mountPopper();
        p.open.value = false;
        await nextTick();
        p.field.focus();
        expect(p.unmount().defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(p.field);

        p.field.blur();
        p.unmount();
        expect(document.activeElement).toBe(p.trigger);

        // A consumer that prevents the event first keeps its say.
        p.trigger.blur();
        p.unmount(true);
        expect(document.activeElement).toBe(document.body);
        p.done();
    });

    it("places the open Select list and menu against a consumer's reference", async () => {
        const [reference, open] = [document.createElement("div"), ref(false)];
        const wrapper = mount(
            defineComponent(() => () => [
                h(Select, { open: open.value }, () => [
                    h(SelectTrigger),
                    h(SelectContent, { reference }, () => h(SelectItem, { value: "a" })),
                ]),
                h(DropdownMenu, { open: open.value }, () => [
                    h(DropdownMenuTrigger),
                    h(DropdownMenuContent, { reference }, () => h(DropdownMenuItem)),
                ]),
            ]),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        open.value = true;
        for (let i = 0; i < 4; i++) await nextTick();
        const placed = wrapper.findAllComponents({ name: "PopperContent" });
        expect(placed.map((popper) => popper.props("reference") === reference)).toEqual([true, true]);
        wrapper.unmount();
    });

    it("hands focus from a sub-menu's row to the trigger as both leave, the sub-menu inert", async () => {
        // reka's Presence holds a leave while the plate's animation changes at the close.
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
            const style = real(el, pseudo);
            const plate = /^menu-(sub-)?content$/.test(el.getAttribute("data-slot") ?? "");
            const name = plate && el.getAttribute("data-state") === "closed" ? "lp-leave" : "none";
            return new Proxy(style, {
                get: (t, k) => {
                    const value = k === "animationName" ? name : Reflect.get(t, k);
                    return typeof value === "function" ? value.bind(t) : value;
                },
            });
        });
        const open = ref(true);
        const wrapper = mount(
            defineComponent(() => () =>
                h(DropdownMenu, { open: open.value }, () => [
                    h(DropdownMenuTrigger, { "data-testid": "t" }, () => "Palette"),
                    h(DropdownMenuContent, null, () =>
                        h(DropdownMenuSub, { defaultOpen: true }, () => [
                            h(DropdownMenuSubTrigger, null, () => "Export"),
                            h(DropdownMenuSubContent, null, () =>
                                h(DropdownMenuItem, null, () => "PNG"),
                            ),
                        ]),
                    ),
                ]),
            ),
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        for (let i = 0; i < 6; i++) await nextTick();
        const plate = document.querySelector('[data-slot="menu-sub-content"]')!;
        (plate.querySelector('[role="menuitem"]') as HTMLElement).focus();
        open.value = false;
        for (let i = 0; i < 6; i++) await nextTick();
        expect(plate.isConnected).toBe(true);
        expect(plate.hasAttribute("inert")).toBe(true);
        expect(document.activeElement).toBe(document.querySelector('[data-testid="t"]'));
        wrapper.unmount();
        vi.restoreAllMocks();
    });
});
