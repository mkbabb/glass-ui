// In a frame a long list opens at its trigger, below 30rem as above it, and toward the side
// with room on the reader's screen, which one IntersectionObserver report gives. On the page
// itself a long list below 30rem is the sheet at the foot, and nothing is observed.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { useFramedRoom } from "@glass/components/select/framedRoom";

type Report = (entries: Partial<IntersectionObserverEntry>[]) => void;
const mounted: { unmount(): void }[] = [];
let reports: { report: Report; target?: Element; gone: boolean }[] = [];

afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
    reports = [];
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

function stage({ framed, narrow = true }: { framed: boolean; narrow?: boolean }) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (query: string) =>
            ({
                matches: query === "(width < 30rem)" && narrow,
                media: query,
                addEventListener: () => {},
                removeEventListener: () => {},
            }) as unknown as MediaQueryList,
    );
    if (framed) vi.spyOn(window, "top", "get").mockReturnValue({} as Window);
    vi.stubGlobal(
        "IntersectionObserver",
        class {
            row: (typeof reports)[number];
            constructor(report: Report) {
                reports.push((this.row = { report, gone: false }));
            }
            observe(target: Element) {
                this.row.target = target;
            }
            unobserve() {}
            disconnect() {
                this.row.gone = true;
            }
        },
    );
}

async function openSelect(n: number) {
    const open = ref(false);
    const Host = defineComponent(() => () =>
        h(Select, { modelValue: "o1", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
            h(SelectTrigger, { "aria-label": "Year" }, () => h(SelectValue)),
            h(SelectContent, {}, () =>
                Array.from({ length: n }, (_, i) => h(SelectItem, { value: `o${i}` }, () => `Option ${i}`)),
            ),
        ]),
    );
    mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
    for (let i = 0; i < 4; i++) await nextTick();
    reports = [];
    open.value = true;
    const plate = () => document.querySelector<HTMLElement>("[data-slot='select-content']");
    await vi.waitFor(() => expect(plate()).not.toBeNull());
    return { open, plate: plate()! };
}

describe("a long Select in a frame", () => {
    it("opens at its trigger on the firm plate, unpainted until the reader's room is known", async () => {
        stage({ framed: true });
        const { plate } = await openSelect(8);
        expect(plate.getAttribute("data-form")).toBe("framed");
        expect(plate.getAttribute("data-plate")).toBe("firm");
        expect(plate.querySelector("[data-slot='select-name']")).toBeNull();
        expect(plate.hasAttribute("data-seating")).toBe(true);
        expect(reports).toHaveLength(1);
        const probe = reports[0]!.target!;
        expect(probe.isConnected).toBe(true);
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 100, 390, 400) }]);
        expect(probe.isConnected).toBe(false);
        expect(reports[0]!.gone).toBe(true);
        await vi.waitFor(() => expect(plate.hasAttribute("data-seating")).toBe(false));
    });

    it("focuses the chosen row without a scroll once the list is in its place", async () => {
        stage({ framed: true });
        const { plate } = await openSelect(8);
        const row = plate.querySelector<HTMLElement>('[role="option"][data-state="checked"]')!;
        row.blur();
        const focus = vi.spyOn(row, "focus");
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 100, 390, 400) }]);
        await vi.waitFor(() => expect(document.activeElement).toBe(row));
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        expect(plate.hasAttribute("data-seating")).toBe(false);
    });

    it("gives the list the keys pressed while it waited, in their order", async () => {
        stage({ framed: true });
        const { plate } = await openSelect(8);
        const rows = [...plate.querySelectorAll<HTMLElement>('[role="option"]')];
        const trigger = document.querySelector<HTMLElement>("[role='combobox']")!;
        trigger.focus();
        const heard = vi.fn();
        trigger.addEventListener("keydown", heard);
        const press = (key: string, on: HTMLElement = trigger) =>
            on.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
        press("ArrowDown");
        press("ArrowDown");
        expect(heard).not.toHaveBeenCalled();
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 100, 390, 400) }]);
        await vi.waitFor(() => expect(document.activeElement).toBe(rows[3]));
        // Nothing is held once the list has them.
        await new Promise((done) => setTimeout(done, 20));
        press("ArrowUp", rows[3]);
        await vi.waitFor(() => expect(document.activeElement).toBe(rows[2]));
    });

    it("drops the keys it holds when it closes before the report", async () => {
        stage({ framed: true });
        const { open } = await openSelect(8);
        const heard = vi.fn();
        document.body.addEventListener("keydown", heard, { once: true });
        const press = () =>
            document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
        press();
        expect(heard).not.toHaveBeenCalled();
        open.value = false;
        await nextTick();
        press();
        expect(heard).toHaveBeenCalledTimes(1);
    });

    it("asks again when it opens after a close that came before the report", async () => {
        stage({ framed: true });
        const { open } = await openSelect(8);
        open.value = false;
        await nextTick();
        open.value = true;
        await nextTick();
        expect(reports).toHaveLength(2);
        expect(reports[1]!.gone).toBe(false);
    });

    it("leaves nothing behind when it closes before the report", async () => {
        stage({ framed: true });
        const { open } = await openSelect(8);
        const probe = reports[0]!.target!;
        open.value = false;
        await nextTick();
        expect(probe.isConnected).toBe(false);
        expect(reports[0]!.gone).toBe(true);
    });

    it("keeps a short list's form", async () => {
        stage({ framed: true });
        const { plate } = await openSelect(7);
        expect(plate.hasAttribute("data-form")).toBe(false);
        expect(plate.getAttribute("data-plate")).toBe("firm");
    });

    it("opens at once where the browser has no IntersectionObserver", async () => {
        stage({ framed: true });
        vi.stubGlobal("IntersectionObserver", undefined);
        const { plate } = await openSelect(8);
        expect(plate.getAttribute("data-form")).toBe("framed");
        expect(plate.hasAttribute("data-seating")).toBe(false);
    });
});

describe("a long Select on the page itself", () => {
    it("is the sheet below 30rem, and nothing is observed", async () => {
        stage({ framed: false });
        const { plate } = await openSelect(8);
        expect(plate.getAttribute("data-form")).toBe("sheet");
        expect(plate.hasAttribute("data-seating")).toBe(false);
        expect(reports).toHaveLength(0);
    });

    it("has no form above 30rem", async () => {
        stage({ framed: false, narrow: false });
        const { plate } = await openSelect(8);
        expect(plate.hasAttribute("data-form")).toBe(false);
        expect(reports).toHaveLength(0);
    });
});

describe("useFramedRoom", () => {
    function read(trigger: DOMRect) {
        const open = ref(false);
        const button = document.createElement("button");
        button.getBoundingClientRect = () => trigger;
        let room!: ReturnType<typeof useFramedRoom>;
        mounted.push(
            mount(
                defineComponent(() => {
                    room = useFramedRoom({ open: () => open.value, trigger: () => button, list: () => null });
                    return () => null;
                }),
            ),
        );
        open.value = true;
        return room;
    }

    it("gives what the frame has beyond the reader's screen", () => {
        stage({ framed: true });
        vi.stubGlobal("innerHeight", 1200);
        const room = read(new DOMRect(0, 200, 100, 40));
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 50, 390, 844) }]);
        expect(room.hidden.value).toEqual({ top: 50, bottom: 306 });
    });

    it("keeps the strip's place when the frame's foot moves", () => {
        stage({ framed: true });
        vi.stubGlobal("innerHeight", 700);
        const room = read(new DOMRect(0, 500, 100, 40));
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 0, 390, 647) }]);
        expect(room.hidden.value).toEqual({ top: 0, bottom: 53 });
        vi.stubGlobal("innerHeight", 1200);
        window.dispatchEvent(new Event("resize"));
        expect(room.hidden.value).toEqual({ top: 0, bottom: 553 });
        vi.stubGlobal("innerHeight", 600);
        window.dispatchEvent(new Event("resize"));
        expect(room.hidden.value).toEqual({ top: 0, bottom: 0 });
    });

    it("keeps 96px below a trigger at the screen's foot", () => {
        stage({ framed: true });
        vi.stubGlobal("innerHeight", 1200);
        const room = read(new DOMRect(0, 200, 100, 40));
        reports[0]!.report([{ isIntersecting: true, intersectionRect: new DOMRect(0, 0, 390, 250) }]);
        expect(room.hidden.value).toEqual({ top: 0, bottom: 1200 - 336 });
    });

    it("counts the whole frame when none of it is reported in sight", () => {
        stage({ framed: true });
        const room = read(new DOMRect(0, 200, 100, 40));
        reports[0]!.report([{ isIntersecting: false, intersectionRect: new DOMRect() }]);
        expect(room.hidden.value).toEqual({ top: 0, bottom: 0 });
    });
});
