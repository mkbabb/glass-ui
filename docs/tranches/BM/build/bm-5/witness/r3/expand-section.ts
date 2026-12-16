/* THE EXPANDED VIEW (styles.css). While the slider is in use, its body (the track and the
   thumbs) floats in the top layer over the root's content box, and its ground grows there.
   In use means: held, a finger down on it before its axis shows (the ground grows on the
   press, and a swipe across folds it), Tab on it, or a mouse resting on it (the sheet
   waits 120 ms). Each is a mark on the root.
   - WHERE IT FLOATS. Where the engine anchors (`anchor()`), the body is anchored to the
     root, so the engine itself keeps it on the root through a scroll, on the thread that
     scrolls. A frame loop reads the root's rectangle while the body floats and writes
     the rest as the body's `translate` and `scale`: the root's border and padding (the
     body rests in the content box, and floats there), what an ancestor's transform does
     to the root, and, where the engine does not anchor, the whole place. It reads every
     frame and writes only on a frame where something changed.
   - WHAT IT CARRIES. Out of the page the body composites through none of its ancestors,
     so it carries what they did: the product of their opacity, their filters innermost
     first, and their masks, each mask mapped from the masked element's box onto the
     body's, so a feather feathers and a pass-through passes. Outside the masked box the
     mask is not a clip: a layer that does not change along an axis, and spans the box on
     it, carries on past the box on that axis. A blend mixes with what lies under its
     group in the page, which a layer in the top layer cannot reach, so a slider inside a
     blended group does not float.
   - WHO TAKES A PRESS. The floating body takes no pointer, so the page's own hit test
     answers at the root's box, which keeps its place in the page: a layer of the page
     over the slider (a sticky bar, a toast) takes its own presses. A press that reaches
     the root under a floating thumb is handed to that thumb (`nearestThumb`). The grown
     margin past the root takes a press and a drag while in use, and only where the root
     is the page's topmost element beside it.
   - Its two paths, the ring Reduce Motion shows (the ground with the band cut out) and
     the margin's reach (the ground with the root's box cut out), are cut as it floats
     and again on any frame its size changed.
   - It returns to the page when its ground has folded: when the shell's last transition
     ends, or at once where nothing is running (a mouse that left inside the dwell).
   - A finger's tap leaves no hover mark: the mark is a mouse's `pointerenter`, never
     `:hover`.
   - Tab is the mark only when the last input before the focus was a key, or once a step
     key is pressed. */
const expandOn = computed(() => props.expand);
const hovered = ref(false);
const focusKey = ref(false);
const fingerDown = ref(false);
let fingerId: number | null = null;
const inUse = computed(
    () =>
        expandOn.value &&
        !props.disabled &&
        (isHeld.value || fingerDown.value || focusKey.value || hovered.value),
);
const bodyRef = useTemplateRef<HTMLElement>("bodyRef");
const shellRef = useTemplateRef<HTMLElement>("shellRef");

/* THE PRESS'S COUNT. A press starts the ground's growth and the press sign in the fill's
   ink; a knob's growth is one more, and the readout's appearance another. A slider whose
   press runs more than two says how many on its root (`data-motion-count`). */
const pressMotions = computed(
    () =>
        (expandOn.value ? 1 : 0) +
        1 +
        (expandOn.value && knobbed.value ? 1 : 0) +
        (expandOn.value && props.valueText ? 1 : 0),
);

/** A capsule's outline as path commands: its long axis is its longer side. */
function capsule(x: number, y: number, w: number, h: number): string {
    const r = Math.min(w, h) / 2;
    return w >= h
        ? `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x + r},${y} Z`
        : `M${x},${y + r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x},${y + h - r} Z`;
}

/** The element the page composites an element through: its slot, its parent, or its
    shadow root's host. */
function flatParent(el: Element): Element | null {
    if (el.assignedSlot) return el.assignedSlot;
    if (el.parentElement) return el.parentElement;
    const node = el.getRootNode();
    return node instanceof ShadowRoot ? node.host : null;
}

const px = (value: string): number => parseFloat(value) || 0;

/** A list split at `sep` outside brackets: a property's layers, or a layer's words. */
function split(value: string, sep: string): string[] {
    const out: string[] = [];
    let depth = 0;
    let from = 0;
    for (let i = 0; i < value.length; i++) {
        const c = value[i];
        if (c === "(") depth++;
        else if (c === ")") depth--;
        else if (c === sep && depth === 0) {
            out.push(value.slice(from, i).trim());
            from = i + 1;
        }
    }
    out.push(value.slice(from).trim());
    return out.filter(Boolean);
}

const KEYWORDS: Record<string, number> = { left: 0, top: 0, center: 50, right: 100, bottom: 100 };

/** A computed length or percentage of `base`: `12px`, `50%`, a keyword, `calc(100% - 12px)`. */
function lengthOf(token: string, base: number): number {
    if (token in KEYWORDS) return (base * KEYWORDS[token]) / 100;
    let sum = 0;
    let sign = 1;
    for (const part of token.replace(/calc\(|\)/g, " ").split(/\s+/)) {
        if (part === "-" || part === "+") sign = part === "-" ? -1 : 1;
        else if (part) sum += sign * (part.endsWith("%") ? (base * px(part)) / 100 : px(part));
    }
    return sum;
}

/** The axes a gradient does not change along: a vertical one is the same across x. */
function flatAxes(image: string): [boolean, boolean] {
    const args = /^(?:repeating-)?linear-gradient\((.*)\)$/.exec(image)?.[1];
    if (args === undefined) return [false, false];
    const first = split(args, ",")[0] ?? "";
    const turn = /^(-?[\d.]+)deg$/.exec(first);
    const deg = turn ? ((Number(turn[1]) % 360) + 360) % 360 : NaN;
    if (/^to (top|bottom)$/.test(first) || deg % 180 === 0) return [true, false];
    if (/^to (left|right)$/.test(first) || deg % 180 === 90) return [false, true];
    return !/^to |deg$|turn$|rad$/.test(first) ? [true, false] : [false, false];
}

const SIDES = ["top", "right", "bottom", "left"] as const;
const insetsOf = (style: CSSStyleDeclaration, padding: boolean): number[] =>
    SIDES.map(
        (side) =>
            px(style.getPropertyValue(`border-${side}-width`)) +
            (padding ? px(style.getPropertyValue(`padding-${side}`)) : 0),
    );

type Layer = { image: string; size: string; at: string; repeat: string; mode: string; op: string };

/** An ancestor's mask layers, mapped onto the floating body, whose top left is at (x, y)
    in the viewport under `scale`. A layer with no area paints nothing and is dropped where
    every layer only adds. */
function maskLayers(el: Element, style: CSSStyleDeclaration, x: number, y: number, scale: number): Layer[] {
    const read = (name: string): string[] =>
        split(style.getPropertyValue(`mask-${name}`) || style.getPropertyValue(`-webkit-mask-${name}`), ",");
    const images = read("image");
    const [sizes, places, repeats, modes, ops, origins] = ["size", "position", "repeat", "mode", "composite", "origin"].map(read);
    const box = el.getBoundingClientRect();
    const w = el instanceof HTMLElement ? el.offsetWidth : box.width;
    const h = el instanceof HTMLElement ? el.offsetHeight : box.height;
    const k = w > 0 ? box.width / w : 1;
    const layers: Layer[] = images.map((image, i) => {
        const pick = (list: string[]): string => list[i % list.length] ?? "";
        const origin = pick(origins);
        const [t, r, b, l] = origin === "border-box" || !origin ? [0, 0, 0, 0] : insetsOf(style, origin === "content-box");
        const aw = w - l - r;
        const ah = h - t - b;
        const size = split(pick(sizes), " ");
        const fills = !size[0] || ["auto", "cover", "contain"].includes(size[0]);
        const sw = fills ? aw : lengthOf(size[0], aw);
        const sh = fills || !size[1] || size[1] === "auto" ? ah : lengthOf(size[1], ah);
        const place = split(pick(places), " ");
        const [ox, oy] =
            place.length === 4
                ? [0, 2].map((j, n) => {
                      const span = n ? ah - sh : aw - sw;
                      const off = lengthOf(place[j + 1], span);
                      return /right|bottom/.test(place[j]) ? span - off : off;
                  })
                : [lengthOf(place[0] ?? "0%", aw - sw), lengthOf(place[1] ?? "50%", ah - sh)];
        const words = split(pick(repeats) || "repeat", " ");
        const rep =
            words[0] === "repeat-x" ? ["repeat", "no-repeat"] : words[0] === "repeat-y" ? ["no-repeat", "repeat"] : [words[0], words[1] ?? words[0]];
        const flat = flatAxes(image);
        if (flat[0] && Math.abs(sw - aw) < 0.5 && Math.abs(ox) < 0.5) rep[0] = "repeat";
        if (flat[1] && Math.abs(sh - ah) < 0.5 && Math.abs(oy) < 0.5) rep[1] = "repeat";
        const s = k / scale;
        return {
            image,
            size: `${sw * s}px ${sh * s}px`,
            at: `${(box.left + (l + ox) * k - x) / scale}px ${(box.top + (t + oy) * k - y) / scale}px`,
            repeat: rep.join(" "),
            mode: pick(modes) || "match-source",
            op: pick(ops) || "add",
            empty: sw <= 0 || sh <= 0,
        } as Layer & { empty: boolean };
    });
    const live = layers.every((layer) => layer.op === "add")
        ? layers.filter((layer) => !(layer as Layer & { empty: boolean }).empty)
        : layers;
    return live.length ? live : [{ image: "linear-gradient(#0000, #0000)", size: "1px 1px", at: "0px 0px", repeat: "no-repeat", mode: "alpha", op: "add" }];
}

/** The root and its ancestors (the flat tree) with their computed styles, read as the body
    floats; the root's own is first. */
let lineage: [Element, CSSStyleDeclaration][] = [];
/** The body's last size, place and paint, so a frame where nothing changed writes nothing. */
let sized = "";
let placed = "";
let painted = "";
/** The body's `translate` as last written. */
let shift: [number, number] = [0, 0];
let following = 0;

const blends = (style: CSSStyleDeclaration): boolean => !["", "normal"].includes(style.mixBlendMode);
const masked = (style: CSSStyleDeclaration): boolean =>
    !["", "none"].includes(style.getPropertyValue("mask-image") || style.getPropertyValue("-webkit-mask-image"));
const MASK_PROPS = ["image", "size", "position", "repeat", "mode", "composite", "origin", "clip"];

function placeBody(): void {
    const root = getRootEl();
    const body = bodyRef.value;
    const own = lineage[0]?.[1];
    if (!root || !body || !own) return;
    const box = root.getBoundingClientRect();
    const w = root.offsetWidth;
    const h = root.offsetHeight;
    const scale = w > 0 ? box.width / w : 1;
    const [t, r, b, l] = insetsOf(own, true);
    // The content box, where the body rests.
    const size = [Math.max(0, w - l - r), Math.max(0, h - t - b)];
    const x = box.left + l * scale;
    const y = box.top + t * scale;
    if (size.join() !== sized) {
        sized = size.join();
        body.style.setProperty("--slider-body-w", `${size[0]}px`);
        body.style.setProperty("--slider-body-h", `${size[1]}px`);
        cutPaths(l, t, r, b);
    }
    // Where the sheet put the body (anchored to the root, or at the viewport's corner), less
    // the shift written last: the shift is the rest of the way to the content box.
    const at = body.getBoundingClientRect();
    const next: [number, number] = [x - (at.left - shift[0]), y - (at.top - shift[1])];
    const place = [...next.map((v) => Math.round(v * 100) / 100), scale].join("|");
    if (place !== placed) {
        placed = place;
        shift = next;
        body.style.setProperty("--slider-body-x", `${next[0]}px`);
        body.style.setProperty("--slider-body-y", `${next[1]}px`);
        body.style.setProperty("--slider-body-scale", String(scale));
    }
    let opacity = 1;
    const filters: string[] = [];
    const layers: Layer[][] = [];
    for (const [el, style] of lineage) {
        opacity *= Number(style.opacity) || 0;
        if (style.filter && style.filter !== "none") filters.push(style.filter);
        if (masked(style)) layers.push(maskLayers(el, style, x, y, scale));
    }
    // One group's layers composite among themselves; each further group meets the rest by
    // `intersect`. The group with most layers goes at the bottom, so every other one has a
    // single layer wherever the page has at most one masked group of several.
    layers.sort((m, n) => m.length - n.length);
    const flat = layers.flatMap((group, g) =>
        group.map((layer, i) => (g < layers.length - 1 && i === group.length - 1 ? { ...layer, op: "intersect" } : layer)),
    );
    const paint = [opacity, filters.join(" ") || "none", JSON.stringify(flat)].join("|");
    if (paint === painted) return;
    painted = paint;
    body.style.setProperty("--slider-body-opacity", String(opacity));
    body.style.setProperty("--slider-body-filter", filters.join(" ") || "none");
    const pick = (key: keyof Layer): string => flat.map((layer) => layer[key]).join(", ");
    const values = [pick("image"), pick("size"), pick("at"), pick("repeat"), pick("mode"), pick("op"), "border-box", "no-clip"];
    MASK_PROPS.forEach((name, i) =>
        flat.length ? body.style.setProperty(`mask-${name}`, values[i]) : body.style.removeProperty(`mask-${name}`),
    );
}

/** Before the body floats: whether the ground is an image, which stays on the band's box. */
function readGround(): void {
    const root = getRootEl();
    const track = root?.querySelector<HTMLElement>(".slider-track");
    if (!root || !track) return;
    root.toggleAttribute("data-image-ground", getComputedStyle(track).backgroundImage !== "none");
}

/** The body's two paths, cut on the grown ground's own box: the ring Reduce Motion shows
    (the ground with the band cut out), and the margin's reach (the ground with the root's
    box cut out). g is read from that box, g out from the band on every side, so no
    registered property is needed (a shadow root's sheet does not register one). */
function cutPaths(l: number, t: number, r: number, b: number): void {
    const track = bodyRef.value?.querySelector<HTMLElement>(".slider-track");
    const shell = shellRef.value;
    if (!track || !shell) return;
    const tw = track.offsetWidth;
    const th = track.offsetHeight;
    const sw = shell.offsetWidth;
    const sh = shell.offsetHeight;
    const g = Math.max(0, (sw - tw) / 2);
    const clamp = (v: number, max: number): number => Math.min(Math.max(v, 0), max);
    // The root's border box, from the shell's corner.
    const x0 = clamp(-l - shell.offsetLeft, sw);
    const y0 = clamp(-t - shell.offsetTop, sh);
    const x1 = clamp(track.parentElement!.offsetWidth + r - shell.offsetLeft, sw);
    const y1 = clamp(track.parentElement!.offsetHeight + b - shell.offsetTop, sh);
    shell.style.setProperty("--slider-ring", `path(evenodd, "${capsule(0, 0, sw, sh)} ${capsule(g, g, tw, th)}")`);
    shell.style.setProperty(
        "--slider-reach",
        `path(evenodd, "${capsule(0, 0, sw, sh)} M${x0},${y0} H${x1} V${y1} H${x0} Z")`,
    );
}

/** Whether the root is the page's topmost element beside the point of a press or a move on
    the margin: the point is moved onto the root's box, where the page answers. */
function rootTopmost(event: PointerEvent): boolean {
    const root = getRootEl();
    if (!root) return false;
    const box = root.getBoundingClientRect();
    const x = Math.min(Math.max(event.clientX, box.left + 1), box.right - 1);
    const y = Math.min(Math.max(event.clientY, box.top + 1), box.bottom - 1);
    const hit = (root.getRootNode() as Document | ShadowRoot).elementFromPoint(x, y);
    return !!hit && root.contains(hit);
}

/** The floating thumb under a point, by the engine's own hit test, with the thumbs taking
    the pointer for that one read. */
function thumbUnder(x: number, y: number): Element | null {
    const body = bodyRef.value;
    const root = getRootEl();
    if (!body || !root) return null;
    body.setAttribute("data-probe", "");
    try {
        return (root.getRootNode() as Document | ShadowRoot).elementFromPoint(x, y)?.closest(".slider-thumb") ?? null;
    } finally {
        body.removeAttribute("data-probe");
    }
}

/** A move on the margin where the root is not topmost turns the margin off, so the layer
    over the slider takes the next press; a move on the root's own box turns it on. */
function onReachMove(event: PointerEvent): void {
    const root = getRootEl();
    if (!root || !bodyRef.value?.matches(":popover-open")) return;
    if (event.target === shellRef.value) {
        if (!rootTopmost(event)) root.setAttribute("data-reach-off", "");
    } else if (event.target === root) {
        root.removeAttribute("data-reach-off");
    }
}

function followRoot(on: boolean): void {
    if (typeof window === "undefined") return;
    cancelAnimationFrame(following);
    following = 0;
    if (!on) return;
    const frame = (): void => {
        placeBody();
        following = requestAnimationFrame(frame);
    };
    following = requestAnimationFrame(frame);
}

function floatBody(): void {
    const body = bodyRef.value;
    const root = getRootEl();
    if (!root || !body?.showPopover || body.matches(":popover-open")) return;
    lineage = [];
    for (let el: Element | null = root; el; el = flatParent(el)) {
        lineage.push([el, getComputedStyle(el)]);
    }
    if (lineage.some(([, style]) => blends(style))) {
        lineage = [];
        return;
    }
    readGround();
    sized = placed = painted = "";
    shift = [0, 0];
    body.style.setProperty("--slider-body-x", "0px");
    body.style.setProperty("--slider-body-y", "0px");
    body.showPopover();
    placeBody();
    followRoot(true);
}

function landBody(): void {
    const body = bodyRef.value;
    followRoot(false);
    lineage = [];
    getRootEl()?.removeAttribute("data-reach-off");
    if (body?.matches(":popover-open")) body.hidePopover();
    for (const name of MASK_PROPS) body?.style.removeProperty(`mask-${name}`);
}

function landWhenFolded(): void {
    requestAnimationFrame(() => {
        if (inUse.value) return;
        if (!shellRef.value?.getAnimations().length) landBody();
    });
}

/* A transition the next one replaces (a hover leaving as the press ends) is cancelled
   with the fold still to run, so the body lands only once none is left running. */
function onShellEnd(event: TransitionEvent): void {
    const shell = shellRef.value;
    if (event.target !== shell || inUse.value) return;
    if (event.propertyName !== "clip-path" && event.propertyName !== "opacity") return;
    if (!shell?.getAnimations().length) landBody();
}

watch(
    inUse,
    (on) => {
        if (on) floatBody();
        else landWhenFolded();
    },
    { flush: "post" },
);

