// lib.mjs: the instrument and the analyses the dock-safari witnesses share (probe.mjs on
// the witness page, live.mjs on the live tracker, read-only).
//
// INIT runs in the page before any script. It reads, once per rendered frame (from a
// ResizeObserver callback, after the frame's layout and before its paint), the boxes of
// the dock's plate, its persistent dark-mode toggle, the folded face's content and every
// seat of the run, with innerHeight, the morph flag and the two panes' opacity. It counts
// the layout reads the page makes: every getComputedStyle and getBoundingClientRect call
// made inside a window `resize` listener, by any caller, and every getComputedStyle call
// made by the dock's `capture` (its measure) anywhere else. The witness's own reads are
// not counted.

export const TOL = 0.5;

export const INIT = () => {
    Error.stackTraceLimit = 60;
    const M = { calls: [], frames: [], rec: false, events: [], lastCall: 0, self: false, inResize: 0 };
    window.__M = M;
    const wrapped = new WeakMap();
    const add = window.addEventListener;
    const remove = window.removeEventListener;
    window.addEventListener = function (type, listener, options) {
        if (type === "resize" && typeof listener === "function") {
            const w = function (e) {
                M.inResize++;
                try {
                    return listener.call(this, e);
                } finally {
                    M.inResize--;
                }
            };
            wrapped.set(listener, w);
            return add.call(this, type, w, options);
        }
        return add.call(this, type, listener, options);
    };
    window.removeEventListener = function (type, listener, options) {
        return remove.call(this, type, (type === "resize" && wrapped.get(listener)) || listener, options);
    };
    const note = (kind) => {
        if (!M.rec || M.self) return;
        if (M.inResize > 0) {
            M.calls.push({ t: performance.now(), resize: true, kind });
            return;
        }
        if (kind !== "gcs") return;
        const s = new Error().stack || "";
        if (/\bcapture\b/.test(s)) M.calls.push({ t: performance.now(), resize: false, kind });
    };
    const gcs = window.getComputedStyle;
    window.getComputedStyle = function (el, pseudo) {
        note("gcs");
        return gcs.call(window, el, pseudo);
    };
    const gbcr = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function () {
        note("rect");
        return gbcr.call(this);
    };
    const label = (t) => {
        const el = t instanceof Element ? t : null;
        const c = el?.closest?.("button,a,[role=button]");
        return c?.getAttribute("aria-label") ?? (el ? el.tagName.toLowerCase() : null);
    };
    for (const type of ["touchstart", "pointerdown", "pointerup", "mousedown", "click"]) {
        add.call(
            window,
            type,
            (e) => M.events.push({ type, t: Math.round(performance.now()), on: label(e.target), pt: e.pointerType }),
            true,
        );
    }
    const r = (el) => {
        if (!el) return null;
        const b = gbcr.call(el);
        return [b.left, b.top, b.right, b.bottom].map((v) => Math.round(v * 100) / 100);
    };
    M.read = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return;
        M.self = true;
        try {
            const run = root.querySelector(".dock-run");
            const summary = root.querySelector(".dock-layer--summary");
            const seats = [...(run?.children ?? [])]
                .filter((c) => c.hasAttribute("data-glass-dock-seat"))
                .map((s) => [s.getAttribute("data-seat") ?? s.getAttribute("aria-label") ?? s.textContent.trim(), r(s)]);
            const since = M.calls.slice(M.lastCall);
            M.lastCall = M.calls.length;
            M.frames.push({
                t: Math.round(performance.now() * 10) / 10,
                ih: window.innerHeight,
                morph: root.hasAttribute("data-morphing"),
                exp: root.classList.contains("expanded"),
                plate: r(root.querySelector(".dock-plate")),
                toggle: r(root.querySelector(".dark-mode-toggle-button")),
                face: r(summary?.firstElementChild ?? null),
                fo: run ? +Number.parseFloat(gcs.call(window, run).opacity).toFixed(3) : null,
                so: summary ? +Number.parseFloat(gcs.call(window, summary).opacity).toFixed(3) : null,
                seats,
                sl: run?.scrollLeft ?? 0,
                calls: since.length,
                resizeCalls: since.filter((c) => c.resize).length,
            });
        } finally {
            M.self = false;
        }
    };
    // The folded face at rest: the plate, the summary pane, each element of the folded
    // face's content (an icon or seal, a label, a chevron), the persistent end's separator
    // and the toggle. Read once, with the dock folded and still.
    M.centre = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return null;
        const pane = root.querySelector(".dock-layer--summary");
        const face = pane?.firstElementChild ?? null;
        return {
            folded: root.classList.contains("collapsed"),
            plate: r(root.querySelector(".dock-plate")),
            pane: r(pane),
            face: r(face),
            faceParts: [...(face?.children ?? [])].map((el) => [`${el.tagName.toLowerCase()} ${el.getAttribute("class") ?? ""}`.trim(), r(el)]),
            facePadding: face ? [getComputedStyle(face).paddingLeft, getComputedStyle(face).paddingRight] : null,
            separator: r(root.querySelector(".dock-persistent .dock-separator")),
            toggle: r(root.querySelector(".dark-mode-toggle-button")),
            rootPadding: [getComputedStyle(root).paddingLeft, getComputedStyle(root).paddingRight],
        };
    };
    M.start = () => {
        M.frames = [];
        M.calls = [];
        M.lastCall = 0;
        M.rec = true;
        const probe = document.createElement("div");
        probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0";
        document.body.appendChild(probe);
        let flip = false;
        const ro = new ResizeObserver(() => M.read());
        ro.observe(probe);
        const tick = () => {
            if (!M.rec) return;
            flip = !flip;
            probe.style.width = flip ? "2px" : "1px";
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        M.stop = () => {
            M.rec = false;
            ro.disconnect();
            probe.remove();
        };
    };
};

export const frame = (page, n = 1) =>
    page.evaluate(
        (k) =>
            new Promise((res) => {
                let i = 0;
                const f = () => (++i >= k ? res() : requestAnimationFrame(f));
                requestAnimationFrame(f);
            }),
        n,
    );

export const center = (b) => (b ? { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2 } : null);

export async function boxOf(page, selector) {
    return page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.right, b.bottom];
    }, selector);
}

/* ── the resize witness ───────────────────────────────────────────────── */

function boxesOf(f) {
    const out = { plate: f.plate, toggle: f.toggle };
    if ((f.so ?? 0) > 0.02) out.face = f.face;
    if ((f.fo ?? 0) > 0.02) for (const [k, b] of f.seats) out[`seat:${k}`] = b;
    return out;
}

/**
 * Through a resize of the viewport's height: every box's vertical step against the
 * frame's change of innerHeight (no reversal, no step over the frame's share), the
 * frames whose resize ran a layout read, and, through a morph, any sideways reversal of
 * the plate's edges or the toggle.
 */
export function analyseResize(frames, morphing) {
    const changed = frames.map((f, i) => (i > 0 && f.ih !== frames[i - 1].ih ? i : -1)).filter((i) => i >= 0);
    const first = changed.length ? changed[0] : 1;
    const last = changed.length ? changed[changed.length - 1] : frames.length - 1;
    const end = Math.min(frames.length - 1, last + 4);
    let reversals = 0;
    let oversteps = 0;
    let worstOver = 0;
    let worstStep = 0;
    const vbad = [];
    for (let i = Math.max(1, first); i <= end; i++) {
        const f = frames[i];
        const p = frames[i - 1];
        const dih = f.ih - p.ih;
        const now = boxesOf(f);
        const was = boxesOf(p);
        for (const key of Object.keys(now)) {
            if (!now[key] || !was[key]) continue;
            for (const edge of [1, 3]) {
                const dy = now[key][edge] - was[key][edge];
                worstStep = Math.max(worstStep, Math.abs(dy));
                const sign = Math.sign(dih);
                if (sign !== 0 ? dy * sign < -TOL : false) {
                    reversals++;
                    vbad.push({ i, key, edge: edge === 1 ? "top" : "bottom", dy: +dy.toFixed(2), dih });
                }
                const over = Math.abs(dy) - Math.abs(dih);
                if (over > TOL) {
                    oversteps++;
                    worstOver = Math.max(worstOver, over);
                    vbad.push({ i, key, edge: edge === 1 ? "top" : "bottom", dy: +dy.toFixed(2), dih });
                }
            }
        }
    }
    // Frames inside the resize (and the four after it) whose window resize ran a layout
    // read, and the reads; and the dock's measure run there from anywhere else.
    let readFrames = 0;
    let resizeReads = 0;
    let captureCalls = 0;
    for (let i = first; i <= end; i++) {
        const f = frames[i];
        if (f.resizeCalls > 0) readFrames++;
        resizeReads += f.resizeCalls;
        captureCalls += f.calls - f.resizeCalls;
    }
    let hReversals = 0;
    const hbad = [];
    if (morphing) {
        const series = {
            "plate.left": (f) => f.plate?.[0],
            "plate.right": (f) => f.plate?.[2],
            "toggle.left": (f) => f.toggle?.[0],
        };
        for (const [key, get] of Object.entries(series)) {
            let dir = 0;
            for (let i = 1; i < frames.length; i++) {
                const a = get(frames[i - 1]);
                const b = get(frames[i]);
                if (a == null || b == null) continue;
                const dx = b - a;
                if (Math.abs(dx) <= TOL) continue;
                const s = Math.sign(dx);
                if (dir && s !== dir) {
                    hReversals++;
                    hbad.push({ i, key, dx: +dx.toFixed(2) });
                }
                dir = s;
            }
        }
    }
    return {
        frames: frames.length,
        resizeFrames: changed.length,
        reversals,
        oversteps,
        worstOver: +worstOver.toFixed(2),
        worstStep: +worstStep.toFixed(2),
        readFrames,
        resizeReads,
        captureCalls,
        hReversals,
        morphFrames: frames.filter((f) => f.morph).length,
        bad: [...vbad.slice(0, 6), ...hbad.slice(0, 6)],
    };
}

/* ── the end of a morph ───────────────────────────────────────────────── */

/** Each morph: [first frame with the flag, first frame after it without]. */
export function morphSegments(frames) {
    const out = [];
    let s = -1;
    for (let i = 0; i < frames.length; i++) {
        const m = frames[i].morph;
        if (m && s < 0) s = i;
        if (!m && s >= 0) {
            out.push([s, i]);
            s = -1;
        }
    }
    return out;
}

const round = (v) => Math.round(v * 100) / 100;

/**
 * The last 12 frames of a morph and the two after it: every step of the plate's four
 * edges, of the toggle, and of what shows of the face (the run's seats on an open, the
 * folded face's content on a fold, each while its pane is over 0.02). A step against an
 * edge's travel over the whole morph is a reversal; an edge with no travel (a horizontal
 * morph's top and bottom, the toggle's top) that steps at all is a stray step; the
 * handover (the frame the flag clears) steps more than the frame before it is a jump.
 */
export function analyseEnd(frames, seg) {
    const [s, e] = seg;
    const open = frames[e].exp;
    const a = Math.max(s, e - 11);
    const b = Math.min(frames.length - 1, e + 2);
    const before = frames[Math.max(0, s - 1)];
    const after = frames[b];
    const tracks = {
        "plate.left": (f) => f.plate?.[0],
        "plate.right": (f) => f.plate?.[2],
        "plate.top": (f) => f.plate?.[1],
        "plate.bottom": (f) => f.plate?.[3],
        "toggle.left": (f) => f.toggle?.[0],
        "toggle.top": (f) => f.toggle?.[1],
    };
    if (open) {
        const ids = frames[e].seats.map(([k]) => k);
        for (const id of ids) {
            const get = (f) => (f.fo > 0.02 ? f.seats.find(([k]) => k === id)?.[1] : undefined);
            tracks[`seat:${id}.left`] = (f) => get(f)?.[0];
            tracks[`seat:${id}.top`] = (f) => get(f)?.[1];
        }
    } else {
        tracks["face.left"] = (f) => (f.so > 0.02 ? f.face?.[0] : undefined);
        tracks["face.top"] = (f) => (f.so > 0.02 ? f.face?.[1] : undefined);
    }
    const faults = [];
    const steps = {};
    for (const [key, get] of Object.entries(tracks)) {
        const v0 = get(before) ?? get(frames[s]);
        const v1 = get(after);
        const net = v0 == null || v1 == null ? 0 : v1 - v0;
        const dir = Math.abs(net) > TOL ? Math.sign(net) : 0;
        const list = [];
        for (let i = a + 1; i <= b; i++) {
            const p = get(frames[i - 1]);
            const q = get(frames[i]);
            if (p == null || q == null) {
                list.push(null);
                continue;
            }
            const d = q - p;
            list.push(round(d));
            if (dir === 0 && Math.abs(d) > TOL) faults.push({ key, kind: "stray", frame: i - e, d: round(d) });
            else if (dir !== 0 && d * dir < -TOL) faults.push({ key, kind: "reversal", frame: i - e, d: round(d) });
            if (i === e) {
                const prev = list.length >= 2 ? list[list.length - 2] : null;
                if (Math.abs(d) > TOL && prev != null && Math.abs(d) > Math.abs(prev) + TOL) {
                    faults.push({ key, kind: "handover", frame: 0, d: round(d), prev });
                }
            }
        }
        steps[key] = list;
    }
    // Over the whole morph and the two frames after it: how far what shows of the entering
    // face travels up or down and sideways while it shows, and whether the plate's top or
    // height ever moves.
    const shown = [];
    for (let i = s; i <= b; i++) {
        const f = frames[i];
        if (open) {
            if (f.fo > 0.02 && f.seats[0]) shown.push(f.seats[0][1]);
        } else if (f.so > 0.02 && f.face) shown.push(f.face);
    }
    const span = (k) => (shown.length ? round(Math.max(...shown.map((x) => x[k])) - Math.min(...shown.map((x) => x[k]))) : null);
    const plates = frames.slice(Math.max(0, s - 1), b + 1).map((f) => f.plate).filter(Boolean);
    const travel = {
        faceY: span(1),
        faceX: span(0),
        plateTop: plates.length ? round(Math.max(...plates.map((p) => p[1])) - Math.min(...plates.map((p) => p[1]))) : null,
        plateHeight: plates.length ? round(Math.max(...plates.map((p) => p[3] - p[1])) - Math.min(...plates.map((p) => p[3] - p[1]))) : null,
    };
    return {
        kind: open ? "open" : "fold",
        travel,
        frames: e - s,
        ms: round(frames[e].t - frames[s].t),
        steps: Object.fromEntries(Object.entries(steps).filter(([k]) => k.startsWith("plate") || k.startsWith("toggle") || k.startsWith("face"))),
        seatSteps: Object.fromEntries(Object.entries(steps).filter(([k]) => k.startsWith("seat")).slice(0, 4)),
        faults,
    };
}

/* ── the whole morph ──────────────────────────────────────────────────── */

const spread = (xs) => (xs.length ? round(Math.max(...xs) - Math.min(...xs)) : null);

/**
 * Over the whole morph and the two frames after it, for everything that shows: how far
 * each box's top and bottom travel (an up-and-down shift), and how far each content box's
 * width and height change (a scale on the seats, the folded face or the toggle, which
 * repaints their text and glyphs while they move). Seats are read one by one while the run
 * shows (over 0.02), the folded face while the summary shows, the toggle and the plate on
 * every frame. `overlap` is the largest min(run, summary) opacity in one frame.
 */
export function analyseWhole(frames, seg) {
    const [s, e] = seg;
    const b = Math.min(frames.length - 1, e + 2);
    const items = {};
    const add = (key, box) => {
        if (!box) return;
        (items[key] ??= []).push(box);
    };
    let overlap = 0;
    for (let i = Math.max(0, s - 1); i <= b; i++) {
        const f = frames[i];
        add("plate", f.plate);
        add("toggle", f.toggle);
        if ((f.so ?? 0) > 0.02) add("face", f.face);
        if ((f.fo ?? 0) > 0.02) for (const [k, box] of f.seats) add(`seat:${k}`, box);
        overlap = Math.max(overlap, Math.min(f.fo ?? 0, f.so ?? 0));
    }
    const out = {};
    let worstY = 0;
    let worstScale = 0;
    for (const [key, boxes] of Object.entries(items)) {
        const top = spread(boxes.map((x) => x[1]));
        const bottom = spread(boxes.map((x) => x[3]));
        const height = spread(boxes.map((x) => x[3] - x[1]));
        const width = key === "plate" ? null : spread(boxes.map((x) => x[2] - x[0]));
        out[key] = { top, bottom, height, width };
        worstY = Math.max(worstY, top ?? 0, bottom ?? 0);
        if (key !== "plate") worstScale = Math.max(worstScale, height ?? 0, width ?? 0);
    }
    return { kind: frames[e].exp ? "open" : "fold", frames: e - s, worstY, worstScale, overlap: round(overlap), items: out };
}

/** The folded face's centring, from `M.centre()`: where its content sits in its pill. */
export function analyseCentre(c) {
    if (!c?.plate || !c.face) return null;
    const mid = (x) => (x[0] + x[2]) / 2;
    const parts = c.faceParts.filter(([, box]) => box && box[2] > box[0]);
    const chev = parts.find(([name]) => /chev/i.test(name));
    const body = parts.filter((p) => p !== chev);
    const group = body.length ? [Math.min(...body.map(([, x]) => x[0])), 0, Math.max(...body.map(([, x]) => x[2])), 0] : null;
    const regionEnd = c.separator ? c.separator[0] : c.toggle ? c.toggle[0] : c.plate[2];
    return {
        padStart: round(c.face[0] - c.plate[0]),
        padEnd: c.toggle ? round(c.plate[2] - c.toggle[2]) : round(c.plate[2] - c.face[2]),
        facePadding: c.facePadding,
        plateCentre: round(mid(c.plate)),
        faceCentre: round(mid(c.face)),
        groupCentre: group ? round(mid(group)) : null,
        groupOffPlate: group ? round(mid(group) - mid(c.plate)) : null,
        groupOffFace: group ? round(mid(group) - mid(c.face)) : null,
        groupOffRegion: group ? round(mid(group) - (c.plate[0] + regionEnd) / 2) : null,
        faceFromStart: round(c.face[0] - c.plate[0]),
        faceToSeparator: round(regionEnd - c.face[2]),
        faceOffRegion: round(mid(c.face) - (c.plate[0] + regionEnd) / 2),
        persistentWidth: c.toggle ? round(c.plate[2] - (c.separator ? c.separator[0] : c.toggle[0])) : 0,
    };
}
