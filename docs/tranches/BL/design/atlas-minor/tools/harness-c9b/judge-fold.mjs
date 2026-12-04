// judge-fold.mjs: the fold's judge (round 5), shared by r5-probe.mjs and r5-fold.mjs. Round 4's,
// with the allowance on the clock round 5 ships: a frame advances a motion by its interval held
// to one 30 Hz frame (`frameStep`), so a step may move what the clock covers in the time between
// its two readings, at most one 30 Hz frame per frame spanned, and never less than one 60 Hz
// frame per frame spanned (round 4's allowance, kept for readings taken close together).
//
// Two corrections to what the sampler hands back, as round 3's reader made them:
// - Readings of one frame. The sampler reads each frame in a task posted from its rAF callback.
//   When the engine runs the next frame first, that task reads the next frame, so one frame can
//   be read more than once. Readings with the same frame count are one frame (the last is kept),
//   and the frames between two readings are the difference of their counts.
// - The 2^25 width. WebKit reports a header cell whose width is 0 as 33,554,432 px wide while
//   the table does not overflow. Such a cell's width is read as the viewport less the others.
//
// A third, for runs recorded before the probe waited for the last phase's sampler to stop: the
// sampler of one phase could run on into the next beside that phase's own, so a phase could hold
// two interleaved runs of readings, each with its own frame count. Only the run that started with
// the phase is kept.

/** How many 60 Hz frames of a motion the clock may cover between two readings `ms` apart that
 *  span `frames` frames: the time between them, held to one 30 Hz frame per frame, and at least
 *  one 60 Hz frame per frame. */
export function span30(ms, frames) {
    return Math.max(frames, Math.min(ms, frames * (1000 / 30)) / (1000 / 60));
}

/** The phase's readings, one per frame, of the sampler that started with the phase. */
export function clean(raw) {
    const runs = [];
    for (const f of raw) {
        // A reading continues the run whose last count it follows most closely.
        let best = null;
        for (const run of runs) {
            const d = f.fc - run.at(-1).fc;
            if (d >= 0 && d <= 12 && (!best || d < best.d)) best = { run, d };
        }
        if (best) best.run.push(f);
        else runs.push([f]);
    }
    // The phase's own sampler is the one whose count starts lowest.
    const own = runs.reduce((a, b) => (b[0].fc < a[0].fc ? b : a), runs[0] ?? []);
    const out = [];
    for (const f of own) {
        if (out.length && out.at(-1).fc === f.fc) out[out.length - 1] = f;
        else out.push(f);
    }
    return out.map((f) => {
        const total = f.ws.reduce((x, y) => x + y, 0);
        const ws = f.ws.map((w) => (f.cw != null && w > f.cw + 1 ? Math.max(0, +(f.cw - (total - w)).toFixed(2)) : w));
        return { ...f, ws, moving: f.moving ?? f.mv };
    });
}

/** Judges one phase's frames, every step: no overflow, a leaving column's last width and an
 *  arriving one's first at most 1.5 px, at least three moving frames, and every step within
 *  one 60 Hz frame of the clock times the widest figure column beside the moving one, per frame
 *  spanned, plus half a pixel (round 3's allowance). A step where the host changed width is the
 *  host's. `actAt` is when the change (a resize or a switch) was made. A reading of a frame that
 *  started before it but was taken after it read a layout that frame never painted, so its
 *  overflow is counted apart. With `switched`, the switch's frame (the first that starts after
 *  the switch) and the frame after it are reported, and the switch's frame must move no column
 *  by more than 0.5 px. */
export function judgeFold(raw, { bound, actAt, switched = actAt != null }) {
    const frames = clean(raw);
    const steps = [];
    const vanished = [];
    const appeared = [];
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1];
        const b = frames[i];
        if (b.n < a.n) vanished.push({ ft: b.ft, from: a.n, to: b.n, leftWidth: a.ws.slice(b.n).reduce((x, y) => x + y, 0), leftOpacity: a.os.at(-1) });
        if (b.n > a.n) appeared.push({ ft: b.ft, from: a.n, to: b.n, newWidth: b.ws.slice(a.n).reduce((x, y) => x + y, 0), newOpacity: b.os.at(-1) });
        const n = Math.min(a.n, b.n);
        let m = 0;
        let at = -1;
        for (let c = 0; c < n; c++) {
            const d = Math.abs(b.ws[c] - a.ws[c]);
            if (d > m) {
                m = d;
                at = c;
            }
        }
        const beside = Math.max(...a.ws.slice(1, n - 1), ...b.ws.slice(1, n - 1));
        const spanned = Math.max(1, (b.fc ?? 0) - (a.fc ?? 0));
        const allow = bound * beside * span30(b.ft - a.ft, spanned) + 0.5;
        steps.push({ i, ft: b.ft, ms: +(b.ft - a.ft).toFixed(1), frames: spanned, max: +m.toFixed(2), column: at, n: `${a.n}->${b.n}`, allow: +allow.toFixed(2), over: +(m / allow).toFixed(3), host: b.host !== a.host || b.cw !== a.cw });
    }
    const worst = steps.filter((s) => !s.host).reduce((w, s) => (s.over > (w?.over ?? -1) ? s : w), null);
    const movingFrames = frames.filter((f) => f.moving > 0).length;
    const across = (f) => actAt != null && f.rc != null && f.ft < actAt && f.ft + f.rc > actAt;
    const wide = (f) => f.sw != null && f.sw > f.cw + 1;
    const overflow = frames.filter((f) => wide(f) && !across(f)).length;
    const overflowUnpainted = frames.filter((f) => wide(f) && across(f)).length;
    const readAcross = frames.filter(across).length;
    let switchFrame = null;
    let afterSwitch = null;
    if (switched) {
        const k = frames.findIndex((f) => f.ft > actAt);
        if (k > 0) {
            switchFrame = steps[k - 1];
            afterSwitch = steps[k] ?? null;
        }
    }
    const switchHeld = !switched || (switchFrame != null && switchFrame.max <= 0.5 && (afterSwitch == null || afterSwitch.over <= 1));
    return {
        frames: frames.length,
        readings: raw.length,
        movingFrames,
        overflow,
        overflowUnpainted,
        vanished,
        appeared,
        switchFrame,
        afterSwitch,
        readAcross,
        worst,
        over: worst ? worst.over : 0,
        held: overflow === 0 && vanished.every((v) => v.leftWidth <= 1.5) && appeared.every((v) => v.newWidth <= 1.5) && (!worst || worst.over <= 1) && movingFrames >= 3 && switchHeld,
    };
}
