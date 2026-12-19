import { afterEach, describe, expect, it, vi } from "vitest";
import { computed, nextTick, ref } from "vue";
import { useSelectionGroup } from "@glass/composables/motion/core";
import { mountComposable } from "../../utils/mountComposable";

/** A scroller 100 px wide whose third item sits past its end, so a reveal of that item
 *  has somewhere to go. */
function rail() {
    const scroller = document.createElement("div");
    scroller.style.overflowX = "auto";
    Object.defineProperty(scroller, "clientWidth", { configurable: true, get: () => 100 });
    Object.defineProperty(scroller, "scrollWidth", { configurable: true, get: () => 400 });
    scroller.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    const items = [0, 1, 2].map((i) => {
        const b = document.createElement("button");
        b.getBoundingClientRect = () => new DOMRect(i * 150, 0, 80, 40);
        scroller.append(b);
        return b;
    });
    document.body.append(scroller);
    const scrolls = vi.fn();
    scroller.scrollBy = scrolls as unknown as typeof scroller.scrollBy;
    scroller.scrollTo = scrolls as unknown as typeof scroller.scrollTo;
    const page = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const pageBy = vi.spyOn(window, "scrollBy").mockImplementation(() => {});
    return { scroller, items, scrolls, page, pageBy };
}

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

describe("useSelectionGroup: who reveals", () => {
    const options = computed(() => ["a", "b", "c"].map((value) => ({ value, label: value })));

    it("a model write from outside moves the selection and scrolls nothing", async () => {
        const { scroller, items, scrolls, page, pageBy } = rail();
        const model = ref<string | undefined>("a");
        const { result, unmount } = mountComposable(() =>
            useSelectionGroup({
                options,
                model,
                containerRef: ref(scroller),
                buttonRefs: ref(items),
            }),
        );
        model.value = "c";
        await nextTick();
        expect(result.isSelected("c")).toBe(true);
        expect(scrolls).not.toHaveBeenCalled();
        expect(page).not.toHaveBeenCalled();
        expect(pageBy).not.toHaveBeenCalled();
        for (const item of items) expect(item.scrollIntoView).not.toHaveBeenCalled();
        unmount();
    });

    it("select(), the press and key path, brings the same item into view", async () => {
        const { scroller, items, scrolls } = rail();
        const model = ref<string | undefined>("a");
        const { result, unmount } = mountComposable(() =>
            useSelectionGroup({
                options,
                model,
                containerRef: ref(scroller),
                buttonRefs: ref(items),
            }),
        );
        result.select("c", 2);
        await nextTick();
        expect(model.value).toBe("c");
        expect(scrolls).toHaveBeenCalledWith({ left: 280, top: 0 });
        unmount();
    });
});
