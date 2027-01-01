// A strip its own box cannot hold is a Select, and a strip again once the box holds it.
// happy-dom has no layout, so the lengths are stubbed: each tab is 100 px and the box around
// the strip is `room`. A real engine's boxes are read in the lane's own witness.
import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { Select, SelectContent } from "@glass/components/select";
import { SegmentedTabs } from "@glass/components/tabs";

const OPTIONS = ["Day", "Week", "Month"].map((label) => ({ label, value: label.toLowerCase() }));
let room = 0;
let observers: Stub[] = [];
class Stub {
    targets = new Set<Element>();
    constructor(private tell: (entries: { target: Element; contentRect: { width: number; height: number } }[]) => void) {
        observers.push(this);
    }
    observe(el: Element) {
        this.targets.add(el);
    }
    unobserve(el: Element) {
        this.targets.delete(el);
    }
    disconnect() {
        this.targets.clear();
    }
    deliver() {
        if (this.targets.size)
            this.tell([...this.targets].map((target) => ({ target, contentRect: { width: room, height: 32 } })));
    }
}

const SEAT = ".segmented-tabs__seat";
/** The seat is as wide as the tabs it was told of, up to `room`; the strip fills it, and at `max-content` is its tabs. */
const widthOf = (el: HTMLElement): number => {
    if (el.matches(SEAT)) return Math.min(room, parseFloat(el.style.getPropertyValue("--_strip-inline")) || Infinity);
    if (!el.matches(".segmented-tabs")) return 100;
    if (el.style.getPropertyValue("inline-size") === "max-content") return el.querySelectorAll(".segmented-tab").length * 100;
    return Math.min(room, el.parentElement?.matches(SEAT) ? widthOf(el.parentElement) : Infinity);
};
const wrappers: VueWrapper[] = [];

beforeEach(() => {
    observers = [];
    vi.stubGlobal("ResizeObserver", Stub);
    const get = (name: string, read: (el: HTMLElement) => number) =>
        vi.spyOn(HTMLElement.prototype, name as "offsetWidth", "get").mockImplementation(function (this: HTMLElement) {
            return read(this);
        });
    get("offsetWidth", widthOf);
    get("clientWidth", widthOf);
    get("offsetLeft", (el) => [...(el.parentElement?.querySelectorAll(".segmented-tab") ?? [])].indexOf(el) * 100);
    const style = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el) => {
        const read = style(el);
        const set: Record<string, () => string> = {
            width: () => `${widthOf(el as HTMLElement)}px`,
            height: () => "38px",
            boxSizing: () => "border-box",
        };
        return new Proxy(read, { get: (_, key) => (el.matches(`${SEAT}, ${SEAT} > *`) && set[key as string]?.()) || Reflect.get(read, key, read) });
    });
});
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

async function resize(px: number) {
    room = px;
    for (const o of [...observers]) o.deliver();
    await new Promise((done) => requestAnimationFrame(done));
    await nextTick();
}
async function strip(px: number, props: Record<string, unknown> = {}) {
    const w = mount(SegmentedTabs, { props: { options: OPTIONS, modelValue: "week", ariaLabel: "Range", responsive: true, ...props }, attachTo: document.body });
    wrappers.push(w);
    await nextTick();
    await resize(px);
    return w;
}
const form = (w: VueWrapper) => (w.find(".segmented-tabs__mobile").exists() ? "select" : "strip");

describe("SegmentedTabs fold", () => {
    it("is a strip where its tabs fit and a Select where they do not, by its own box", async () => {
        expect(form(await strip(300))).toBe("strip");
        const w = await strip(299 - 1);
        expect(form(w)).toBe("select");
        expect(w.get("button").attributes("aria-label")).toBe("Range");
        expect(w.find(".segmented-indicator").exists()).toBe(false);
    });

    it("gives the Select the name a site gave the strip by reference", async () => {
        const w = await strip(200, { ariaLabel: undefined, "aria-labelledby": "coming" });
        expect(w.get("button").attributes("aria-labelledby")).toBe("coming");
        expect(w.get("button").attributes("aria-label")).toBeUndefined();
    });

    it("comes back once its box holds the tabs, and not before", async () => {
        const w = await strip(200);
        await resize(280);
        expect(form(w)).toBe("select");
        await resize(320);
        expect(form(w)).toBe("strip");
        await resize(250);
        expect(form(w)).toBe("select");
    });

    it("pans, and never folds, unless responsive is asked for; and never folds upright", async () => {
        const w = await strip(200, { responsive: undefined, style: "padding: 0px" });
        expect(form(w)).toBe("strip");
        expect(w.find(SEAT).exists()).toBe(false);
        expect(w.get(".segmented-tabs").attributes("data-overflow")).toBe("");
        await w.setProps({ responsive: true });
        await resize(200);
        expect(form(w)).toBe("select");
        await w.setProps({ responsive: false });
        await resize(200);
        expect(form(w)).toBe("strip");
        expect(form(await strip(200, { orientation: "vertical" }))).toBe("strip");
    });

    it("reads the strip again when its options change", async () => {
        const w = await strip(200);
        await w.setProps({ options: OPTIONS.slice(0, 2) });
        await resize(200);
        expect(form(w)).toBe("strip");
    });

    it("reads a strip that was out of layout as it is shown", async () => {
        const w = await strip(200);
        expect(form(w)).toBe("select");
        await resize(0);
        await w.setProps({ options: OPTIONS.slice(0, 2) });
        await resize(0);
        await resize(200);
        expect(form(w)).toBe("strip");
    });

    it("folds a strip first shown where it does not fit in the delivery that shows it", async () => {
        room = 0;
        const w = await strip(0);
        room = 200;
        for (const o of [...observers]) o.deliver();
        await nextTick();
        expect(form(w)).toBe("select");
    });

    it.each([
        ["new options", { options: OPTIONS.slice(0, 2) }],
        ["responsive off", { responsive: false }],
        ["a turn upright", { orientation: "vertical" as const }],
    ])("takes %s that came while its list was open once the list has left", async (_, change) => {
        const w = await strip(200);
        w.getComponent(Select).vm.$emit("update:open", true);
        await w.setProps(change);
        await resize(200);
        expect(form(w)).toBe("select");
        const list = w.getComponent(SelectContent);
        w.getComponent(Select).vm.$emit("update:open", false);
        await resize(200);
        expect(form(w)).toBe("select");
        list.vm.$emit("leaveFinished");
        await nextTick();
        await resize(200);
        expect(form(w)).toBe("strip");
    });

    it("stands in one seat, whose size is the strip's own in either form", async () => {
        const w = await strip(400, { class: "flex-1", style: "margin: 4px", "data-testid": "range" });
        const seat = w.get<HTMLElement>(SEAT);
        const told = () => [seat.element.style.getPropertyValue("--_strip-inline"), seat.element.style.getPropertyValue("--_strip-block")];
        expect(told()).toEqual(["300px", "38px"]);
        expect(seat.classes()).toContain("flex-1");
        expect(seat.element.style.margin).toBe("4px");
        expect(w.get(".segmented-tabs").attributes("data-testid")).toBe("range");
        await resize(200);
        expect(form(w)).toBe("select");
        expect(w.get(SEAT).element).toBe(seat.element);
        expect(told()).toEqual(["300px", "38px"]);
        expect(w.get(".segmented-tabs__mobile").attributes("data-testid")).toBe("range");
    });

    it("keeps the keyboard on the control", async () => {
        const w = await strip(300);
        w.get<HTMLElement>('[tabindex="0"]').element.focus();
        await resize(200);
        expect(document.activeElement).toBe(w.get("button").element);
        await resize(300);
        expect(document.activeElement).toBe(w.get('[tabindex="0"]').element);
    });
});
