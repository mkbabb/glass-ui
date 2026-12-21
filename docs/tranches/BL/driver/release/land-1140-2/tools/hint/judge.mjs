// judge.mjs <readings json> [--base <readings json>] [--expect cure|base|<plant>]
// Rules on one witness reading: each cell green or red, with the values it read. Every
// ref is held to the cure's bar, so v11.3.0 reads red where it lacks a behaviour; under
// --expect base only the guard cells (a hint over a trigger, the capped hint, the moving
// hint) are judged by what they keep, since there every hint takes the pointer. With
// --base, the strip offsets, the site's scrollWidth and the overflow flags are compared
// with the base reading (v11.3.0), state by state, to 0.01 px. Prints a markdown table.
import { readFileSync } from "node:fs";

const av = process.argv.slice(2);
const R = JSON.parse(readFileSync(av[0], "utf8"));
const opt = {};
for (let i = 1; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const B = opt.base ? JSON.parse(readFileSync(opt.base, "utf8")) : null;
const rows = [];
const row = (cell, key, ok, why) => rows.push({ cell, key, ok, why });
const each = (cell, fn) => {
    for (const [k, v] of Object.entries(R.cells[cell] ?? {})) {
        if (v?.error) row(cell, k, false, `error: ${v.error.slice(0, 160)}`);
        else fn(k, v);
    }
};

each("pass", (k, v) => row("pass", k, v.pe === "none" && v.wrapperPe === "none" && v.pressLandsUnder && v.keptOnHint && v.closedAway,
    `pointer-events ${v.pe}/${v.wrapperPe}; press lands under: ${v.pressLandsUnder}; kept on the hint: ${v.keptOnHint}; closed away: ${v.closedAway}`));
each("neighbour", (k, v) => row("neighbour", k, v.bOpenAfterArrivalMs !== null && v.bOpenAfterArrivalMs <= 200 && v.aClosed,
    `next open ${v.bOpenAfterArrivalMs} ms after arrival; first closed: ${v.aClosed}`));
each("escape", (k, v) => row("escape", k, v.closed, `closed: ${v.closed}`));
for (const cell of ["toolbar", "column"])
    each(cell, (k, v) => row(cell, k, v.covered.length > 0 && v.keptOnHint && v.otherOpened.length === 0 && (opt.expect === "base" || (v.hoverable && v.writes === 1)),
        `covers ${v.covered.join(" ") || "none"}; data-hoverable ${v.hoverable} (${v.writes} writes); kept on the hint: ${v.keptOnHint}; other opened: ${v.otherOpened.join(" ") || "none"}`));
each("moving", (k, v) => {
    if (opt.expect === "base") return row("moving", k, true, "no reading on the base: every hint takes the pointer");
    row("moving", k, v.start.covers.length === 0 && !v.start.hoverable && v.over.covers.length > 0 && v.over.hoverable && v.back.covers.length === 0 && !v.back.hoverable,
        `at rest covers ${v.start.covers.join(" ") || "none"} (hoverable ${v.start.hoverable}); moved covers ${v.over.covers.join(" ") || "none"} (hoverable ${v.over.hoverable}); back covers ${v.back.covers.join(" ") || "none"} (hoverable ${v.back.hoverable})`);
});
each("capped", (k, v) => row("capped", k, v.capped && v.keptOnHint && v.scrolledTo > 0 && v.openAfterWheel && (opt.expect === "base" || v.hoverable),
    `capped ${v.capped}; data-hoverable ${v.hoverable}; kept on the hint: ${v.keptOnHint}; wheel scrolled to ${Math.round(v.scrolledTo)}; open after: ${v.openAfterWheel}`));
each("tap", (k, v) => row("tap", k, v.coarse && !v.openAfterTap, `pointer coarse: ${v.coarse}; open after a tap: ${v.openAfterTap}`));
each("delay", (k, v) => {
    if (typeof v === "number" || v === null) {
        const ok = v !== null && v >= 250 && v <= 450;
        row("delay", k, ok, `first hint open ${v} ms after the pointer arrived`);
    } else {
        const t = v.pagerOpenMs;
        const ok = t !== null && t >= 250 && t <= 450;
        row("delay", `${k} pager`, ok, `pager dot's hint open ${t} ms after the pointer arrived`);
    }
});
each("fade", (k, v) => {
    const ok = v.inMs !== null && v.inMs <= 170 && v.inMs >= 70 && v.outMs !== null && v.outMs <= 110;
    row("fade", k, ok, `in ${v.inMs} ms (${v.inSteps.length} frames between), out ${v.outMs} ms`);
});
each("type", (k, v) => row("type", k, v.font >= 14, `${v.font} px`));
each("gap", (k, v) => {
    const want = 8;
    row("gap", k, Object.values(v).every((g) => Math.abs(g - want) <= 0.75), Object.entries(v).map(([s, g]) => `${s} ${g}`).join(", "));
});

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
each("offsets", (k, v) => {
    for (const [state, s] of Object.entries(v)) {
        const b = B?.cells.offsets?.[k]?.[state];
        const parts = [`overflow ${s.overflow}`, `scrollWidth ${s.scrollW}`, `indicator off its tab ${Math.round(s.indicatorOnTab * 100) / 100}`, `role on .${(s.roleHolder?.cls ?? "").split(" ").slice(0, 1)} with ${s.roleHolder?.tabs} tabs`, `track mask ${s.trackMask}`];
        let ok = s.indicatorOnTab <= 0.5 && /segmented-tabs/.test(s.roleHolder?.cls ?? "") && (s.trackMask === "none" || s.trackMask === undefined);
        if (b) {
            const o = same(s.offsets, b.offsets);
            const f = s.overflow === b.overflow;
            const w = s.scrollW === b.scrollW && s.siteScrollW === b.siteScrollW;
            ok &&= o && f && w;
            parts.push(`tab offsets ${o ? "equal" : "DIFFER"} to the base's, flag ${f ? "equal" : "DIFFERS"}, scrollWidth ${w ? "equal" : `DIFFERS (base ${b.scrollW})`}`);
        }
        row("offsets", `${k} ${state}`, ok, parts.join("; "));
    }
});
const paintRow = (cell, k, st, s) => {
    const p = s.px;
    const cutS = s.ends?.start;
    const cutE = s.ends?.end;
    const want = { start: [false, true], mid: [true, true], end: [true, false] }[st];
    const feather = (cut, d) => (cut ? d > 30 : d <= 3);
    // A band the reading could not take (null) fails the cell rather than reading as 0.
    const bands = [p.trackTopStart, p.trackTopEnd, p.trackBottomStart, p.trackBottomEnd];
    const track = bands.some((x) => typeof x !== "number") ? Infinity : Math.max(...bands);
    const ok = !!s.ends && cutS === want[0] && cutE === want[1] && feather(cutS, p.startBand) && feather(cutE, p.endBand) && p.middle <= 3 && track <= 3 && s.trackMask === "none";
    row(cell, `${k} ${st}`, ok, `ends ${cutS ? "start " : ""}${cutE ? "end" : ""}; ramps ${s.ramps?.start ?? "-"}/${s.ramps?.end ?? "-"}; Δ start band ${p.startBand}, end band ${p.endBand}, middle ${p.middle}; track's trim bands Δ top ${p.trackTopStart}/${p.trackTopEnd}, bottom ${p.trackBottomStart ?? "not read"}/${p.trackBottomEnd ?? "not read"}; track mask ${s.trackMask}`);
};
each("paint", (k, v) => {
    for (const [st, s] of Object.entries(v)) paintRow("paint", k, st, s);
});
each("prm", (k, v) => paintRow("prm", k, "mid", v.mid));
each("tween", (k, v) => row("tween", k, v.port && v.endRisingFrames >= 2 && v.startFallingFrames >= 2, v.port ? `end ramp rising over ${v.endRisingFrames} frames, start ramp falling over ${v.startFallingFrames}` : "no port"));
each("follow", (k, v) => row("follow", k, v.before <= 0.5 && v.after <= 0.5 && Math.abs(v.scrolledBy - 60) <= 1, `scrolled ${v.scrolledBy}; indicator off its tab ${v.before} then ${v.after}`));
each("drag", (k, v) => {
    for (const [w, d] of Object.entries(v)) row("drag", `${k} ${w}`, d.grabbable && !!d.want && d.model === d.want, `box ${w}, overflow ${d.overflow}: dragged to ${d.model}, wanted ${d.want}`);
});
each("rail", (k, v) => {
    if (!v.rail) return row("rail", k, false, "no useStripOverflow on this ref");
    const s0 = v.steps[0];
    const last = v.steps.at(-1);
    const first = v.steps[1];
    const pan1 = first ? Math.abs(first.scrollLeft - Math.min(first.max, s0.cardLeft[3] - 4)) <= 1 : false;
    const ok = s0.overflow && !s0.start && s0.end && !s0.earlier && s0.later && s0.laterTab === "-1" && pan1 && !last.end && !last.later && last.earlier && last.flips.start === 1 && last.flips.end === 1 && v.keysReached === 12 && !(v.railListeners ?? []).includes("scroll");
    row("rail", k, ok, `at rest: start ${s0.start}, end ${s0.end}, buttons ${s0.earlier ? "earlier " : ""}${s0.later ? "later" : ""} (tabindex ${s0.laterTab}); first pan to ${first?.scrollLeft} (card 4 at ${s0.cardLeft[3]}); after ${v.steps.length - 1} presses: start ${last.start}, end ${last.end}; flips start ${last.flips.start}, end ${last.flips.end}; keys reached ${v.keysReached}/12; scroller listeners ${(v.railListeners ?? ["(not read)"]).join(" ") || "none"}`);
});

const red = rows.filter((r) => !r.ok).length;
console.log(`### ${opt.label ?? R.label} on ${R.engine}: ${rows.length - red} green, ${red} red\n`);
console.log("| cell | case | | reading |\n|---|---|---|---|");
for (const r of rows) console.log(`| ${r.cell} | ${r.key} | ${r.ok ? "green" : "**red**"} | ${r.why} |`);
