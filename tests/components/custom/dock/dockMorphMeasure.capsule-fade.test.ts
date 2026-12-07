import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ref } from "vue";
import { useDockExpandedSize } from "@glass/components/dock/composables/dockMorphMeasure";
import { mountComposable } from "../../../utils/mountComposable";

/*
 * The reduced-motion fade beside a capsule. The root's box is the pair's, so the pair's one
 * cast fades out at the root's old box and in at its new one from two copies that draw the
 * shadow alone, with the root's own shadow down for the fade. Each body's glass fades out
 * where it stood and in where it stands, and where a body covers a place before and after
 * (the folded dock under the open dock's own plate), one copy holds the glass there at full
 * strength, its ink and its veil's tier eased on the fade's clock. Folded, the capsule is
 * hidden, so its plate and its seats fade in whole where they land on an expand and out
 * where they stood on a fold, whether or not the change moved them. A dock without the
 * slot fades as before. The fade's strength is an `opacity()` filter, so a host's opacity
 * on either plate is left to the host, and each plate's copies take it. happy-dom has no
 * Web Animations, so the fade runs over a small model of them: one clock, paused
 * animations the fade steps.
 */

let now = 0;
let frames: FrameRequestCallback[] = [];
const animationsOf = new WeakMap<Element, FakeAnimation[]>();

class FakeKeyframeEffect {
    constructor(
        public target: Element,
        private keyframes: Keyframe[],
        private timing: KeyframeEffectOptions,
    ) {}
    getKeyframes() {
        return this.keyframes;
    }
    getTiming() {
        return this.timing;
    }
    getComputedTiming() {
        return { endTime: Number(this.timing.duration) || 0 };
    }
}

class FakeAnimation {
    private time = 0;
    private held = false;
    private state: "live" | "finished" | "idle" = "live";
    constructor(public effect: FakeKeyframeEffect) {}
    get playState(): AnimationPlayState {
        if (this.state !== "live") return this.state;
        return this.held ? "paused" : "running";
    }
    get currentTime() {
        return this.state === "idle" ? null : this.time;
    }
    set currentTime(time: number | null) {
        this.time = Number(time);
    }
    get playbackRate() {
        return 1;
    }
    pause() {
        this.held = true;
    }
    finish() {
        this.state = "finished";
        this.time = this.effect.getComputedTiming().endTime;
    }
    cancel() {
        this.state = "idle";
    }
    /** The strength the animation's `opacity()` filter paints now, on a linear curve. */
    strength(): number {
        const [from, to] = this.effect
            .getKeyframes()
            .map((frame) => Number(/opacity\(([^)]+)\)$/.exec(String(frame.filter ?? ""))?.[1]));
        const p = Math.min(1, this.time / (this.effect.getComputedTiming().endTime || 1));
        return from + (to - from) * p;
    }
}

function animate(this: Element, keyframes: Keyframe[], timing: KeyframeEffectOptions) {
    const animation = new FakeAnimation(new FakeKeyframeEffect(this, keyframes, timing));
    animationsOf.set(this, [...(animationsOf.get(this) ?? []), animation]);
    return animation as unknown as Animation;
}

function getAnimations(this: Element) {
    return (animationsOf.get(this) ?? []).filter((a) => a.playState !== "idle") as unknown as Animation[];
}

function frame(ms = 16) {
    now += ms;
    const due = frames;
    frames = [];
    for (const callback of due) callback(now);
}

type Box = { left: number; top: number; width: number; height: number };
const rects = new Map<Element, Box>();

function rectOf(el: Element): DOMRect {
    const px = (name: string) => Number.parseFloat((el as HTMLElement).style.getPropertyValue(name)) || 0;
    const box = rects.get(el) ?? (el.hasAttribute("data-copy")
        ? { left: px("left"), top: px("top"), width: px("width"), height: px("height") }
        : { left: 0, top: 0, width: 0, height: 0 });
    const { left, top, width, height } = box;
    return { left, top, width, height, x: left, y: top, right: left + width, bottom: top + height, toJSON() {} } as DOMRect;
}

/** Each posture's cast, and the capsule's plate and seats not painted folded, as a
 *  stylesheet gives them: the fade lifts its inline stand-downs to read the posture's own. */
const SHEET = `.glass-dock.folded { box-shadow: 0 0 12px rgba(0, 0, 0, 0.12); }
.glass-dock.open { box-shadow: 0 0 20px rgba(0, 0, 0, 0.14); }
.glass-dock.folded .dock-capsule-plate { visibility: hidden; }
.glass-dock.folded .dock-capsule[inert]:not([data-copy]) { visibility: hidden; }`;

/** The posture's boxes, centred on 150: the folded dock is its summary alone, 56 wide,
 *  and opening grows the pair about the same centre, the capsule at its trailing end. */
const AT = {
    folded: { root: { left: 122, top: 0, width: 56, height: 50 }, plate: { left: 122, top: 0, width: 56, height: 50 } },
    open: { root: { left: 0, top: 0, width: 300, height: 50 }, plate: { left: 0, top: 0, width: 190, height: 50 } },
} as const;
const CAPSULE_PLATE: Box = { left: 198, top: 0, width: 102, height: 50 };
/** The capsule's region: open, the plate's box; folded, out of flow at the folded root's
 *  trailing edge (or, for a dock held at its row's end, where it stood open). */
const CAPSULE_REGION = { open: { left: 198, top: 5, width: 102, height: 40 }, folded: { left: 76, top: 5, width: 102, height: 40 } };

function dock(capsule: boolean, region_at: typeof CAPSULE_REGION = CAPSULE_REGION) {
    const sheet = document.createElement("style");
    sheet.textContent = SHEET;
    document.head.append(sheet);
    const root = document.createElement("div");
    root.className = "glass-dock";
    if (capsule) root.setAttribute("data-capsule", "");
    const plate = document.createElement("div");
    plate.className = "dock-plate";
    const controls = document.createElement("div");
    controls.className = "dock-controls";
    const region = document.createElement("div");
    region.className = "dock-persistent dock-capsule";
    region.append(document.createElement("button"));
    const capsulePlate = document.createElement("div");
    capsulePlate.className = "dock-plate dock-capsule-plate";
    if (capsule) controls.append(region, capsulePlate);
    root.append(plate, controls);
    document.body.append(root);
    let posture: keyof typeof AT = "open";
    Object.defineProperty(plate, "offsetWidth", { get: () => AT[posture].plate.width });
    const at = (to: keyof typeof AT) => {
        posture = to;
        root.classList.remove("open", "folded");
        root.classList.add(to);
        rects.set(root, AT[to].root);
        rects.set(plate, AT[to].plate);
        rects.set(region, region_at[to]);
        // Folded, the dock makes its capsule inert, as GlassDock does.
        region.inert = to === "folded";
        rects.set(capsulePlate, CAPSULE_PLATE);
        // The veil's tier, which a static plate paints its veil on: 0 folded, 1 open.
        for (const el of [plate, capsulePlate]) el.style.setProperty("--dock-expand-t", to === "open" ? "1" : "0");
    };
    const shadowAt = (to: keyof typeof AT) => {
        const was = posture;
        at(to);
        const shadow = getComputedStyle(root).boxShadow;
        at(was);
        return shadow;
    };
    return { root, plate, capsulePlate, region, at, shadowAt };
}

/** The dock's fade over a change, as the morph runs it: `first`, the change, `fade`. */
function fadeOf(capsule: boolean, region_at?: typeof CAPSULE_REGION) {
    const d = dock(capsule, region_at);
    const { result: sized } = mountComposable(() =>
        useDockExpandedSize({
            rootEl: ref(d.root),
            contentEl: ref(null),
            expandedEl: ref(null),
            collapsedEl: ref(null),
            axis: ref("horizontal"),
        }),
    );
    const change = (from: keyof typeof AT, to: keyof typeof AT) => {
        d.at(from);
        sized.first();
        d.at(to);
        sized.fade();
    };
    return { ...d, change };
}

const copiesOf = (root: HTMLElement, kind: string) => [...root.querySelectorAll<HTMLElement>(`:scope > [data-copy="${kind}"]`)];
const regionCopies = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>(`:scope > .dock-controls > [data-copy="region"]`)];
const strength = (el: HTMLElement) => (animationsOf.get(el) ?? []).at(-1)?.strength() ?? Number.NaN;
const tiers = (el: HTMLElement) => (animationsOf.get(el) ?? []).at(-1)?.effect.getKeyframes().map((k) => k["--dock-t"]);
const placed = (el: HTMLElement) => [el.style.left, el.style.width];

describe("the reduced-motion fade beside a capsule", () => {
    beforeEach(() => {
        now = 0;
        frames = [];
        rects.clear();
        vi.stubGlobal("KeyframeEffect", FakeKeyframeEffect);
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
        vi.spyOn(HTMLElement.prototype, "animate").mockImplementation(animate as never);
        vi.spyOn(HTMLElement.prototype, "getAnimations").mockImplementation(getAnimations as never);
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            return rectOf(this);
        });
    });
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
        document.body.innerHTML = "";
        document.head.innerHTML = "";
    });

    it("cross-fades the pair's one cast between the root's old box and its new one", () => {
        const d = fadeOf(true);
        const [folded, open] = [d.shadowAt("folded"), d.shadowAt("open")];
        expect(folded).not.toBe(open);
        d.change("folded", "open");
        // The root's own shadow stands down by a rule while the fade runs; its style is not written.
        expect(d.root.hasAttribute("data-fading")).toBe(true);
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("");
        const [out, into] = copiesOf(d.root, "cast");
        expect(copiesOf(d.root, "cast")).toHaveLength(2);
        expect(placed(out!)).toEqual(["122px", "56px"]);
        expect(out!.style.boxShadow).toBe(folded);
        expect(placed(into!)).toEqual(["0px", "300px"]);
        expect(into!.style.boxShadow).toBe(open);
        // No glass copy casts: the pair has one shadow, on every frame.
        for (const glass of copiesOf(d.root, "glass")) expect(glass.style.boxShadow).toBe("none");
        // The old cast starts whole and the new one from nothing.
        expect([strength(out!), strength(into!)]).toEqual([1, 0]);
        for (let i = 0; i < 4; i++) frame();
        expect(strength(out!) + strength(into!)).toBeCloseTo(1, 6);
        expect(strength(into!)).toBeGreaterThan(0);
        expect(strength(into!)).toBeLessThan(1);
        for (let i = 0; i < 12; i++) frame();
        expect(d.root.querySelectorAll("[data-copy]")).toHaveLength(0);
        expect(d.root.hasAttribute("data-fading")).toBe(false);
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("");
    });

    it("holds the glass where the folded dock lies under the open dock's plate, and fades the capsule's plate in whole", () => {
        const d = fadeOf(true);
        d.change("folded", "open");
        const holds = copiesOf(d.root, "hold");
        // The old body against the new one: the folded box, which the open dock's own plate
        // covers, so the copy is the new body's box cut to it. Against the capsule's plate:
        // nothing, as the folded dock keeps no room for the capsule.
        expect(holds).toHaveLength(1);
        expect(placed(holds[0]!)).toEqual(["0px", "190px"]);
        expect(holds[0]!.style.clipPath).toMatch(/^path\("/);
        // It never fades: only its ink and its veil's tier ease, from the folded dock's to
        // the open dock's.
        expect(holds[0]!.style.filter).toBe("");
        expect(holds[0]!.style.getPropertyValue("--dock-expand-t")).toBe("var(--dock-t)");
        expect(tiers(holds[0]!)).toEqual(["0", "1"]);
        // The capsule's entering glass is cut nowhere and fades in from nothing.
        const capsuleIn = copiesOf(d.root, "glass").find((el) => el.style.left === "198px");
        expect(capsuleIn?.style.clipPath).toBe("none");
        expect(strength(capsuleIn!)).toBe(0);
        expect(d.capsulePlate.style.visibility).toBe("hidden");
        for (let i = 0; i < 16; i++) frame();
        expect(d.capsulePlate.style.visibility).toBe("");
        expect(d.capsulePlate.style.opacity).toBe("");
    });

    it("fades the capsule's plate out whole where it stood on a fold", () => {
        const d = fadeOf(true);
        d.change("open", "folded");
        const [out, into] = copiesOf(d.root, "cast");
        expect(placed(out!)).toEqual(["-122px", "300px"]);
        expect(placed(into!)).toEqual(["0px", "56px"]);
        // Placed from the root's new box, which starts at 122: the folded body's whole box,
        // under the open dock's plate. Its tier eases from the open dock's to the folded
        // dock's, and the capsule's leaving glass keeps the tier it painted and fades whole.
        const holds = copiesOf(d.root, "hold");
        expect(holds).toHaveLength(1);
        expect(placed(holds[0]!)).toEqual(["0px", "56px"]);
        expect(tiers(holds[0]!)).toEqual(["1", "0"]);
        const capsuleOut = copiesOf(d.root, "glass").find((el) => el.style.left === "76px");
        expect(capsuleOut?.style.getPropertyValue("--dock-expand-t")).toBe("1");
        expect(capsuleOut?.style.clipPath).toBe("none");
        expect(strength(capsuleOut!)).toBe(1);
    });

    for (const [name, at] of [
        ["centred", CAPSULE_REGION],
        ["held where it stood", { open: CAPSULE_REGION.open, folded: CAPSULE_REGION.open }],
    ] as const) {
        it(`fades the capsule's seats in where they land and out where they stood (${name})`, () => {
            const d = fadeOf(true, at);
            const seat = d.region.firstElementChild as HTMLElement;
            d.change("folded", "open");
            // Shown where it was hidden: no copy, and its seats fade in from nothing.
            expect(regionCopies(d.root)).toHaveLength(0);
            expect(strength(seat)).toBe(0);
            for (let i = 0; i < 16; i++) frame();
            d.change("open", "folded");
            // Hidden where it was shown: a copy fades out where it stood, and the hidden
            // region's own seats take no fade.
            const [ghost] = regionCopies(d.root);
            expect(ghost).toBeDefined();
            expect(placed(ghost!)).toEqual([`${at.open.left - AT.folded.root.left}px`, "102px"]);
            expect(strength(ghost!)).toBe(1);
            expect(ghost!.inert).toBe(true);
            expect((animationsOf.get(seat) ?? []).filter((a) => a.playState !== "idle")).toHaveLength(0);
        });
    }

    it("leaves each plate's opacity and the dock's own shadow to the host", () => {
        const d = fadeOf(true);
        d.root.style.setProperty("box-shadow", "0 2px 4px red");
        d.plate.style.setProperty("opacity", "0.75");
        d.capsulePlate.style.setProperty("opacity", "0.5");
        d.change("folded", "open");
        // The capsule's copies take its plate's opacity, the dock's its own, each frame.
        const glass = copiesOf(d.root, "glass");
        const capsuleIn = glass.find((el) => el.style.left === "198px");
        const leaving = glass.find((el) => el.style.left === "122px");
        frame();
        expect(capsuleIn?.style.opacity).toBe("0.5");
        expect(leaving?.style.opacity).toBe("0.75");
        d.capsulePlate.style.setProperty("opacity", "0.25");
        frame();
        expect(capsuleIn?.style.opacity).toBe("0.25");
        expect(d.capsulePlate.style.opacity).toBe("0.25");
        // The cast that comes draws the dock's own shadow, and it is back when the fade ends.
        const [, into] = copiesOf(d.root, "cast");
        expect(into!.style.boxShadow).toBe("0 2px 4px red");
        for (let i = 0; i < 16; i++) frame();
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 2px 4px red");
        expect(d.root.style.getPropertyPriority("box-shadow")).toBe("");
    });

    it("leaves a dock without the slot to fade as it did, each glass copy with its own shadow", () => {
        const d = fadeOf(false);
        const [folded, open] = [d.shadowAt("folded"), d.shadowAt("open")];
        d.change("folded", "open");
        expect(copiesOf(d.root, "cast")).toHaveLength(0);
        const shadows = copiesOf(d.root, "glass").map((el) => el.style.boxShadow);
        expect(shadows.sort()).toEqual([folded, open].sort());
        expect(d.root.hasAttribute("data-fading")).toBe(true);
    });
});
