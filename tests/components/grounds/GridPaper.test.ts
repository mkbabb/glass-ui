// Grid paper as a part: what it puts on the page, and the switch every ground hears.
import { mount } from "@vue/test-utils";
import { renderToString } from "@vue/server-renderer";
import { afterEach, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick, withDirectives } from "vue";
import { GridPaper, useGrounds, vGroundClear } from "@glass/components/grounds";
import { clearBoxes, onWords } from "@glass/components/grounds/clear";
import { squareOf } from "@glass/components/grounds/gridPaper";

afterEach(() => vi.restoreAllMocks());

it("is decorative: hidden from a screen reader, with two sheets and a lens that is not laid out", () => {
    const w = mount(GridPaper, { attachTo: document.body });
    expect(w.attributes("aria-hidden")).toBe("true");
    expect(w.findAll(".grid-paper__sheet")).toHaveLength(2);
    expect((w.find("canvas").element as HTMLCanvasElement).style.display).toBe("");
    w.unmount();
});

it("asks for no frame at rest, and lands one square back for each square the offset goes on", async () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const w = mount(GridPaper, { attachTo: document.body, props: { offset: 3 } });
    const at = () => Number((w.element as HTMLElement).style.getPropertyValue("--_at"));
    expect(at()).toBe(2); // 5 less 3: the picture of a sheet moved back by 3
    await w.setProps({ offset: 4 });
    expect(at()).toBe(1);
    await w.setProps({ offset: 3 });
    expect(at()).toBe(2);
    expect(raf).not.toHaveBeenCalled();
    w.unmount();
});

it("renders on a server with its lines, before any script", async () => {
    const html = await renderToString(createSSRApp({ render: () => h(GridPaper, { step: "1rem" }) }));
    expect(html).toContain("grid-paper__sheet");
    expect(html).toContain("--_raw:1rem");
    // Every line at the fine weight until the marked words are cut out.
    expect(html).not.toContain("data-cut");
});

it("one switch is the same for every caller", () => {
    useGrounds().paused.value = true;
    expect(useGrounds().paused.value).toBe(true);
    useGrounds().paused.value = false;
});

it("a marked word is heard as it comes, changes and goes, and its box has 24 px round it", async () => {
    const heard = vi.fn();
    const stop = onWords(heard);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 100, 50, 20));
    const w = mount(
        { props: ["on"], render(this: { on: boolean }) { return withDirectives(h("h1", "Words"), [[vGroundClear, this.on]]); } },
        { props: { on: true } },
    );
    expect(heard).toHaveBeenCalledTimes(1);
    const ground = new DOMRect(0, 0, 800, 600);
    expect(clearBoxes(ground)).toEqual([[76, 76, 174, 144]]);
    expect(clearBoxes(ground, 0)).toEqual([[100, 100, 150, 120]]);
    await w.setProps({ on: false });
    await nextTick();
    expect(clearBoxes(ground)).toEqual([]);
    await w.setProps({ on: true });
    expect(clearBoxes(ground)).toHaveLength(1);
    w.unmount();
    expect(clearBoxes(ground)).toEqual([]);
    stop();
});

it("a marked word that moves with no scroll and no new size is read again once it is still", () => {
    vi.useFakeTimers();
    const seen: { tell: (share: number) => void; margin: string; off: boolean }[] = [];
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", class {
        me;
        constructor(run: (e: { intersectionRatio: number }[]) => void, how: { rootMargin: string }) {
            seen.push((this.me = { tell: (share) => run([{ intersectionRatio: share }]), margin: how.rootMargin, off: false }));
        }
        observe(): void {}
        disconnect(): void { this.me.off = true; }
    });
    let top = 100;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(() => new DOMRect(100, top, 50, 20));
    const w = mount({ render: () => withDirectives(h("h1", "Words"), [[vGroundClear]]) });
    const heard = vi.fn();
    const stop = onWords(heard);
    vi.advanceTimersByTime(150);
    expect(heard).toHaveBeenCalledTimes(1);
    expect(seen).toHaveLength(1);
    expect(seen[0]!.margin).toMatch(/^-100px /);
    // The observer's first word is where it stands, and says nothing.
    seen[0]!.tell(1);
    vi.advanceTimersByTime(500);
    expect(heard).toHaveBeenCalledTimes(1);
    top = 250;
    seen[0]!.tell(0);
    vi.advanceTimersByTime(150);
    expect(heard).toHaveBeenCalledTimes(2);
    expect(seen[0]!.off).toBe(true);
    expect(seen[1]!.margin).toMatch(/^-250px /);
    // It was still going when the new one first looked.
    top = 260;
    seen[1]!.tell(0.5);
    vi.advanceTimersByTime(150);
    expect(heard).toHaveBeenCalledTimes(3);
    // Clipped out of sight, it is watched for coming into view anywhere.
    seen[2]!.tell(0);
    expect(seen[3]!.margin).toBe("0px");
    // With no ground left, nothing watches.
    stop();
    expect(seen[3]!.off).toBe(true);
    w.unmount();
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

it("a square is whole device pixels, and a size a browser can lay out", () => {
    expect(squareOf(25.5, 1)).toBe(26);
    expect(squareOf(25.5, 2)).toBe(25.5);
    expect(squareOf(24, 3)).toBe(24);
    expect(squareOf(25.5, 3)).toBe(26); // 77 device px is not a whole number of 64ths
});

it("runs nothing for a moving pointer while a theme leaves it out", async () => {
    const style = document.createElement("style");
    style.textContent = ".grid-paper{display:none}";
    document.head.append(style);
    const w = mount(GridPaper, { attachTo: document.body });
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const box = vi.spyOn(Element.prototype, "getBoundingClientRect");
    for (let i = 0; i < 5; i++) document.dispatchEvent(new PointerEvent("pointermove", { clientX: 40 + i * 9, clientY: 40 }));
    await nextTick();
    expect(raf).not.toHaveBeenCalled();
    expect(box).not.toHaveBeenCalled();
    w.unmount();
    style.remove();
});

it("cuts a marked word out of the stronger lines alone, and mends it when the mark goes", async () => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
        return this.tagName === "P" ? new DOMRect(100, 60, 200, 30) : new DOMRect(0, 0, 800, 600);
    });
    const w = mount(
        {
            props: ["on"],
            render(this: { on: boolean }) {
                return h("div", [h(GridPaper), withDirectives(h("p", "Quiet"), [[vGroundClear, this.on]])]);
            },
        },
        { props: { on: true }, attachTo: document.body },
    );
    const clip = (weight: string) => (w.find(`[data-weight="${weight}"] > .grid-paper__back`).element as HTMLElement).style.getPropertyValue("clip-path");
    expect(w.find(".grid-paper").attributes("data-cut")).toBe("");
    expect(clip("strong")).toContain("M100 60H300V90H100Z");
    expect(clip("fine")).toBe("");
    await w.setProps({ on: false });
    await nextTick();
    expect(clip("strong")).toBe("none");
    w.unmount();
});
