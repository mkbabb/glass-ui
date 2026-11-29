// fold-remount.test.ts (round 4's SCI critic): does a column's content survive its fold?
// Run inside a cure tree only (copied to tests/); not part of the patch.
// The moving column's cells wrap their content in the fold's clip (FoldClip) while it moves and
// unwrap it when it settles. This counts the mounts of a cell component across a fold and a
// return, and reads whether a focused sort button in the column keeps its node and its focus as
// the fold starts.
import { mount } from "@vue/test-utils";
import { defineComponent, h, markRaw, nextTick, onMounted, type Component } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import DataTable from "@glass/components/data-table/DataTable.vue";
import type { DataTableColumn } from "@glass/components/data-table/types";

let mounts = 0;
const Counted = defineComponent({
    props: { value: { type: null, default: null } },
    setup(props) {
        onMounted(() => (mounts += 1));
        return () => h("span", { "data-counted": "" }, String(props.value));
    },
});

function fitObserver(room: { value: number }, widths: Record<string, number>) {
    const observers: { cb: ResizeObserverCallback; targets: Element[] }[] = [];
    class FitResizeObserver {
        private readonly record: { cb: ResizeObserverCallback; targets: Element[] };
        constructor(cb: ResizeObserverCallback) {
            this.record = { cb, targets: [] };
            observers.push(this.record);
        }
        observe(target: Element) {
            this.record.targets.push(target);
        }
        unobserve() {}
        disconnect() {
            this.record.targets = [];
        }
    }
    const sizeOf = (target: Element): number => {
        const el = target as HTMLElement;
        if (el.dataset.column !== undefined) return widths[el.dataset.column] ?? 0;
        if (el.classList.contains("data-table-ruler")) return room.value;
        return 1200;
    };
    const deliver = () => {
        for (const { cb, targets } of observers) {
            if (targets.length === 0) continue;
            cb(
                targets.map((target) => {
                    const size = sizeOf(target);
                    const box = [{ inlineSize: size, blockSize: 0 }];
                    return { target, contentRect: { width: size, height: 0 }, borderBoxSize: box, contentBoxSize: box } as unknown as ResizeObserverEntry;
                }),
                {} as ResizeObserver,
            );
        }
    };
    vi.stubGlobal("ResizeObserver", FitResizeObserver);
    return deliver;
}

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("a folding column's content", () => {
    it("counts the cell component's mounts and the sort button's focus across a fold and a return", async () => {
        const room = { value: 900 };
        const deliver = fitObserver(room, { a: 200, b: 200, c: 200, d: 200 });
        const columns: DataTableColumn[] = ["a", "b", "c", "d"].map((key) => ({
            key,
            label: key.toUpperCase(),
            width: "200px",
            sortable: key === "d",
            component: key === "d" ? markRaw(Counted) : undefined,
        }));
        mounts = 0;
        const wrapper = mount(DataTable as Component, {
            attachTo: document.body,
            props: { columns, rows: [{ _id: "1", a: 1, b: 2, c: 3, d: 4 }], fit: true, sort: null },
        });
        await nextTick();
        deliver();
        await nextTick();
        const log: Record<string, unknown> = { atRest: mounts };
        const button = wrapper.findAll("thead th")[3]!.find("button").element as HTMLButtonElement;
        button.focus();
        log.focusedAtRest = document.activeElement === button;

        room.value = 640;
        deliver();
        await nextTick();
        await nextTick();
        const clip = wrapper.find(".data-table-fold").exists();
        const buttonNow = wrapper.findAll("thead th")[3]?.find("button").element;
        log.foldStarted = { clip, mounts, sameButton: buttonNow === button, focusOnButton: document.activeElement === buttonNow, activeIsBody: document.activeElement === document.body };
        await vi.waitFor(() => expect(wrapper.findAll("thead th")).toHaveLength(3), { timeout: 3000 });
        log.folded = mounts;

        room.value = 900;
        deliver();
        await nextTick();
        await nextTick();
        log.returnStarted = { clip: wrapper.find(".data-table-fold").exists(), mounts };
        await vi.waitFor(() => expect(wrapper.find(".data-table-fold").exists()).toBe(false), { timeout: 3000 });
        await nextTick();
        log.returned = mounts;
        console.log("FOLD-REMOUNT", JSON.stringify(log));
        wrapper.unmount();
    });
});
