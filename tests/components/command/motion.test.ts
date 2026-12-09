// A row the query drops fades out where it stood: it stays drawn, hidden from assistive
// tech and out of the keys' reach, until its fade has finished; a row that stays glides,
// or under Reduce Motion fades out where it was and in where it lands; a list that
// shrinks keeps its size until what leaves has faded; and a new query stops only the
// animations the motion started.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";

const realAnimate = HTMLElement.prototype.animate;
const realAnimations = HTMLElement.prototype.getAnimations;
const realBox = HTMLElement.prototype.getBoundingClientRect;
const realMedia = window.matchMedia;
const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    HTMLElement.prototype.animate = realAnimate;
    HTMLElement.prototype.getAnimations = realAnimations;
    HTMLElement.prototype.getBoundingClientRect = realBox;
    window.matchMedia = realMedia;
    document.body.innerHTML = "";
});

/** A made animation: its element, its keyframes, its timing and a cancel to count. */
interface Made {
    el: HTMLElement;
    keyframes: Keyframe[];
    timing: KeyframeAnimationOptions;
    cancel: ReturnType<typeof vi.fn>;
    finished: Promise<void>;
}

/** Records every animation the motion starts; each finishes at once. */
function recordAnimations(): Made[] {
    const made: Made[] = [];
    HTMLElement.prototype.animate = vi.fn(function (
        this: HTMLElement,
        keyframes: Keyframe[],
        timing: KeyframeAnimationOptions,
    ) {
        const anim = { el: this, keyframes, timing, cancel: vi.fn(), finished: Promise.resolve() };
        made.push(anim);
        return anim as unknown as Animation;
    }) as unknown as typeof HTMLElement.prototype.animate;
    return made;
}

/** Rows 30 px tall, laid out by their rank once ranked, else by their place. */
function layOutRows(): void {
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
        if (this.dataset.slot !== "command-item") return new DOMRect(0, 0, 0, 0);
        const place = this.style.order
            ? Number(this.style.order) - 1
            : [...this.parentElement!.children].indexOf(this);
        return new DOMRect(0, place * 30, 200, 30);
    };
}

/** Rows laid out as `layOutRows` does, and a list as tall as the rows left in its flow. */
function layOutList(): void {
    layOutRows();
    const rowBox = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
        if (this.dataset.slot !== "command-list") return rowBox.call(this);
        const inFlow = [...this.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].filter(
            (el) => el.style.display !== "none" && el.style.position !== "absolute",
        );
        return new DOMRect(0, 0, 200, inFlow.length * 30);
    };
}

const reduceMotion = () => {
    window.matchMedia = ((query: string) => ({
        matches: query.includes("reduce"),
        media: query,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
    })) as unknown as typeof window.matchMedia;
};

const TwoRows = defineComponent({
    components: { Command, CommandInput, CommandItem, CommandList },
    setup: () => ({ q: ref("") }),
    template: `<Command><CommandInput v-model="q" /><CommandList>
        <CommandItem value="a">Bwake</CommandItem>
        <CommandItem value="b">Wake</CommandItem>
    </CommandList></Command>`,
});

async function typed(text: string) {
    const wrapper = mount(TwoRows, { attachTo: document.body });
    mounted.push(wrapper);
    await nextTick();
    await wrapper.find("input").setValue(text);
    await nextTick();
    await nextTick();
    return wrapper;
}

const rowOf = (text: string) =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].find(
        (el) => el.textContent?.trim() === text,
    )!;

describe("the ranked rows' motion", () => {
    it("keeps a dropped row drawn and hidden from assistive tech until its fade ends", async () => {
        let finish!: () => void;
        const calls: Keyframe[][] = [];
        HTMLElement.prototype.animate = vi.fn(function (keyframes: Keyframe[]) {
            calls.push(keyframes);
            const finished = new Promise<void>((resolve) => {
                if (keyframes[0]?.opacity === 1 && keyframes[1]?.opacity === 0) finish = resolve;
                else resolve();
            });
            return { cancel: vi.fn(), finished } as unknown as Animation;
        }) as unknown as typeof HTMLElement.prototype.animate;

        const Host = defineComponent({
            components: { Command, CommandInput, CommandItem, CommandList },
            setup: () => ({ q: ref("") }),
            template: `<Command><CommandInput v-model="q" /><CommandList>
                <CommandItem value="a">Apples</CommandItem>
                <CommandItem value="b">Bananas</CommandItem>
            </CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await nextTick();
        await wrapper.find("input").setValue("ban");
        await nextTick();
        await nextTick();
        const apples = [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')].find(
            (el) => el.textContent?.includes("Apples"),
        )!;
        expect(apples.style.display).not.toBe("none");
        expect(apples.getAttribute("aria-hidden")).toBe("true");
        expect(apples.dataset.disabled).toBe("");
        expect(apples.style.position).toBe("absolute");
        expect(calls.some((k) => k[0]?.opacity === 1 && k[1]?.opacity === 0)).toBe(true);

        finish();
        await new Promise((r) => setTimeout(r, 0));
        await nextTick();
        expect(apples.style.display).toBe("none");
        expect(apples.style.position).toBe("");
        wrapper.unmount();
    });

    it("under Reduce Motion fades a moved row out where it was and in where it lands", async () => {
        const made = recordAnimations();
        layOutRows();
        window.matchMedia = ((query: string) => ({
            matches: query.includes("reduce"),
            media: query,
            addEventListener() {},
            removeEventListener() {},
            addListener() {},
            removeListener() {},
        })) as unknown as typeof window.matchMedia;
        await typed("wake");
        // "Wake" (second, 30 px down) ranks first and lands at the top.
        const wake = made.filter((m) => m.el === rowOf("Wake"));
        expect(wake.map((m) => m.keyframes)).toEqual([
            [
                { opacity: 1, translate: "0px 30px" },
                { opacity: 0, translate: "0px 30px", offset: 0.5 },
                { opacity: 0, translate: "0 0", offset: 0.5 },
                { opacity: 1, translate: "0 0" },
            ],
        ]);
        // Nothing travels while it is drawn: a row's place changes only between two
        // keyframes where it is not drawn.
        for (const { keyframes } of made) {
            keyframes.forEach((k, i) => {
                const next = keyframes[i + 1];
                if (!next || (k.translate ?? "0 0") === (next.translate ?? "0 0")) return;
                expect([k.opacity, next.opacity]).toEqual([0, 0]);
            });
        }
    });

    // "ban" drops Apples: the list goes from two rows (60 px) to one (30 px). Its size may
    // leave 60 px only once Apples' fade has ended, so the fade is never cut by the list's
    // edge; under Reduce Motion it then takes 30 px at once.
    it.each([
        ["under Reduce Motion", true],
        ["with full motion", false],
    ])("keeps a shrinking list's size until what leaves has faded, %s", async (_mode, reduced) => {
        const made = recordAnimations();
        layOutList();
        if (reduced) reduceMotion();
        const Host = defineComponent({
            components: { Command, CommandInput, CommandItem, CommandList },
            setup: () => ({ q: ref("") }),
            template: `<Command><CommandInput v-model="q" /><CommandList>
                <CommandItem value="a">Apples</CommandItem>
                <CommandItem value="b">Bananas</CommandItem>
            </CommandList></Command>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        mounted.push(wrapper);
        await nextTick();
        await wrapper.find("input").setValue("ban");
        await nextTick();
        await nextTick();
        const leave = made.find(
            (m) => m.el === rowOf("Apples") && m.keyframes[0]?.opacity === 1 && m.keyframes[1]?.opacity === 0,
        );
        expect(leave).toBeTruthy();
        const fadeEnds = Number(leave!.timing.duration);
        const sizes = made.filter((m) => m.el.dataset.slot === "command-list");
        expect(sizes).toHaveLength(1);
        const { keyframes, timing } = sizes[0];
        expect(keyframes[0].blockSize).toBe("60px");
        // How long the list holds 60 px: up to the last keyframe still at 60 px.
        const lastHeld = keyframes.map((k) => k.blockSize).lastIndexOf("60px");
        const offset = keyframes[lastHeld].offset ?? (lastHeld === keyframes.length - 1 ? 1 : 0);
        expect(Number(offset) * Number(timing.duration)).toBeGreaterThanOrEqual(fadeEnds);
        expect(keyframes.at(-1)!.blockSize).toBe(reduced ? "60px" : "30px");
    });

    it("glides a moved row with full motion", async () => {
        const made = recordAnimations();
        layOutRows();
        await typed("wake");
        const wake = made.filter((m) => m.el === rowOf("Wake")).map((m) => m.keyframes);
        expect(wake).toContainEqual([{ translate: "0px 30px" }, { translate: "0 0" }]);
    });

    it("stops only the animations it started when a new query comes", async () => {
        const made = recordAnimations();
        layOutRows();
        // A row's own transition (its highlight's fill), running when the query comes.
        const transition = { cancel: vi.fn() };
        HTMLElement.prototype.getAnimations = function (this: HTMLElement) {
            const mine = made.filter((m) => m.el === this);
            return (this.dataset.slot === "command-item" ? [transition, ...mine] : mine) as unknown as Animation[];
        };
        const wrapper = await typed("w");
        const first = made.length;
        expect(first).toBeGreaterThan(0);
        await wrapper.find("input").setValue("wa");
        await nextTick();
        await nextTick();
        expect(transition.cancel).not.toHaveBeenCalled();
        expect(made.slice(0, first).some((m) => m.cancel.mock.calls.length > 0)).toBe(true);
    });
});
