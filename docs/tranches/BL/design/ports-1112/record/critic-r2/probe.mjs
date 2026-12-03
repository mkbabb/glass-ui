// probe.mjs, the round-2 critic: adversarial cells on the ports rows, one built page per
// label, read off the critic's own builds.
//
//   node probe.mjs <chromium|webkit|firefox> <port> <out.json> <label,label> <cell,cell> [variant]
//
// One browser per run, a new context per cell, each context and the browser closed in
// finally. Viewports: 1440 x 900 with a mouse; 360, 390, 430 with isMobile and hasTouch
// (Chromium and WebKit; Firefox has no isMobile). Light and dark; Reduce Motion where a
// cell is a motion; forced colours where a cell is a ring. variant "no-timeline" launches
// Firefox with scroll-driven animations turned off by pref (row 51's engine).
import { chromium, webkit, firefox } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, labelsArg, cellsArg, variant] = process.argv.slice(2);
const LABELS = labelsArg.split(",");
const CELLS = cellsArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

function ctxOpts({ vp, scheme = "light", motion = "no-preference", forced = false, hybrid = false }) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (forced) base.forcedColors = "active";
    if (hybrid) return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, hasTouch: true };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    const width = Number(vp);
    if (engine === "firefox") return { ...base, viewport: { width, height: 844 }, deviceScaleFactor: 2 };
    return { ...base, viewport: { width, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA };
}

let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?pt=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
}

const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100;
};
async function shot(page, x, y, w, h) {
    const png = PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: h }, animations: "disabled" }));
    return { png, k: png.width / w, x, y, w, h };
}
const px = (s, cx, cy) => {
    const i = Math.min(s.png.width - 1, Math.max(0, Math.round((cx - s.x) * s.k)));
    const j = Math.min(s.png.height - 1, Math.max(0, Math.round((cy - s.y) * s.k)));
    const o = (j * s.png.width + i) * 4;
    return [s.png.data[o], s.png.data[o + 1], s.png.data[o + 2]];
};

// Sample one computed property of a selector on every frame for ms, started now.
async function armSampler(page, sel, prop, ms) {
    await page.evaluate(
        ({ sel, prop, ms }) => {
            const out = [];
            window.__samples = out;
            const t0 = performance.now();
            const tick = () => {
                const el = document.querySelector(sel);
                if (el) out.push([Math.round(performance.now() - t0), getComputedStyle(el)[prop]]);
                if (performance.now() - t0 < ms) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        },
        { sel, prop, ms },
    );
}
const deg = (v) => (v === "none" || v == null ? 0 : parseFloat(v));

const cells = {
    // Rows 44 and 52a: a closed Select in an open popover or sheet keeps its chevron down;
    // a Select and an Accordion caret turn 0 to 180 with no dip and no frame past 180.
    async chev(page, m) {
        const outRow = {};
        for (const host of ["popover", "sheet"]) {
            await open(page, `s=chev&host=${host}`);
            await sleep(700);
            outRow[`closedIn_${host}`] = await page.evaluate(() => {
                const c = document.querySelector('[data-k="sel"] [data-slot="disclosure-chevron"]');
                return c ? getComputedStyle(c).rotate : "missing";
            });
        }
        await open(page, "s=chev");
        await sleep(300);
        const trace = async (trigSel, chevSel) => {
            await armSampler(page, chevSel, "rotate", 900);
            await page.click(trigSel);
            await sleep(1000);
            const s = await page.evaluate(() => window.__samples);
            const v = s.map(([, r]) => deg(r));
            const moving = s.filter(([, r], i) => i > 0 && deg(r) !== deg(s[i - 1][1]));
            const settle = s.find(([, r]) => Math.abs(deg(r) - 180) < 0.5)?.[0] ?? null;
            return { min: Math.min(...v), max: Math.max(...v), last: v.at(-1), movingFrames: moving.length, reach180ms: settle };
        };
        outRow.select = await trace('[data-k="sel"]', '[data-k="sel"] [data-slot="disclosure-chevron"]');
        await page.keyboard.press("Escape");
        await sleep(500);
        const accChev = await page.evaluate(() => {
            const t = document.querySelector('[data-k="acc-trig"]');
            const c = t?.querySelector('[data-slot="disclosure-chevron"]') ?? t?.querySelector("svg");
            if (!c) return null;
            c.setAttribute("data-cr", "acc-chev");
            return true;
        });
        outRow.accordion = accChev ? await trace('[data-k="acc-trig"]', '[data-cr="acc-chev"]') : "no caret";
        const okClosed = deg(outRow.closedIn_popover) === 0 && deg(outRow.closedIn_sheet) === 0;
        const okTurn = (t) =>
            m.motion === "reduce" ? t.max <= 180.01 && t.min >= -0.01 : t.min >= -0.01 && t.max <= 180.01 && t.last === 180;
        outRow.verdict =
            okClosed && okTurn(outRow.select) && (typeof outRow.accordion === "string" || okTurn(outRow.accordion)) ? "GREEN" : "RED";
        return outRow;
    },

    // Row 45: the trigger and the field at the coarse floor, the field inside its row.
    async floors(page) {
        await open(page, "s=floors");
        await sleep(300);
        return page.evaluate(() => {
            const b = (sel) => {
                const el = document.querySelector(sel);
                if (!el) return null;
                const r = el.getBoundingClientRect();
                return [Math.round(r.top * 10) / 10, Math.round(r.height * 10) / 10, Math.round(r.width * 10) / 10];
            };
            const input = document.querySelector('[data-slot="command-input"]');
            const wrap = input?.closest('[data-slot="command-input-wrapper"]');
            const ir = input.getBoundingClientRect();
            const wr = wrap.getBoundingClientRect();
            return {
                coarse: matchMedia("(pointer: coarse)").matches,
                trigger: b('[data-k="trig"]'),
                input: b('[data-slot="command-input"]'),
                wrapper: [Math.round(wr.top * 10) / 10, Math.round(wr.height * 10) / 10],
                inputInsideWrapper: ir.top >= wr.top - 0.5 && ir.bottom <= wr.bottom + 0.5,
            };
        });
    },

    // Row 47: the pill against its tab on the page, under a half-scale ancestor, and in a
    // popover opened by a press (measured while its entrance scale runs).
    async "ind-pop"(page) {
        await open(page, "s=ind-pop");
        await sleep(600);
        const read = (rootSel) =>
            page.evaluate((rootSel) => {
                const root = document.querySelector(rootSel);
                if (!root) return null;
                const pill = root.querySelector(".segmented-indicator");
                const tab = root.querySelector(".segmented-tab[data-active]");
                return { pill: parseFloat(getComputedStyle(pill).width), tab: tab.offsetWidth, opacity: getComputedStyle(pill).opacity };
            }, rootSel);
        const plain = await read('[data-k="plain"]');
        const half = await read('[data-k="half"]');
        await armSampler(page, '[data-k="pop"] .segmented-indicator', "width", 900);
        await page.click('[data-k="pop-trig"]');
        await sleep(1100);
        const frames = await page.evaluate(() => window.__samples);
        const pop = await read('[data-k="pop"]');
        const widths = frames.map(([, w]) => parseFloat(w));
        const ok = (r) => r && Math.abs(r.pill - r.tab) <= 1;
        return {
            plain,
            half,
            pop,
            popFirstWidths: widths.slice(0, 6),
            verdict: ok(plain) && ok(half) && ok(pop) ? "GREEN" : "RED",
        };
    },

    // Row 48: no keyframe at mount for a force-mounted closed region; the first open after
    // mount still animates (nothing changes in one frame).
    async disc(page, m) {
        await open(page, "s=disc");
        await sleep(200);
        await page.click('[data-k="mount"]');
        const atMount = await page.evaluate(
            () =>
                new Promise((res) =>
                    requestAnimationFrame(() => {
                        const r = document.querySelector('[data-k="region"]');
                        res({
                            armed: r?.hasAttribute("data-armed"),
                            state: r?.getAttribute("data-state"),
                            anims: r ? r.getAnimations().map((a) => a.animationName ?? a.constructor.name) : null,
                            name: r ? getComputedStyle(r).animationName : null,
                        });
                    }),
                ),
        );
        await sleep(800);
        await armSampler(page, '[data-k="region"]', "height", 700);
        await page.click('[data-k="disc-trig"]');
        const firstOpen = await page.evaluate(
            () =>
                new Promise((res) =>
                    requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                            const r = document.querySelector('[data-k="region"]');
                            res({
                                armed: r.hasAttribute("data-armed"),
                                state: r.getAttribute("data-state"),
                                anims: r.getAnimations().map((a) => a.animationName ?? a.constructor.name),
                            });
                        }),
                    ),
                ),
        );
        await sleep(800);
        const hs = (await page.evaluate(() => window.__samples)).map(([t, h]) => [t, Math.round(parseFloat(h))]);
        const distinct = new Set(hs.map(([, h]) => h)).size;
        const noMountAnim = (atMount.anims ?? []).length === 0;
        const opensAnimated = firstOpen.anims.length > 0;
        return {
            atMount,
            firstOpen,
            openHeights: hs.slice(0, 8),
            distinctHeights: distinct,
            verdict: noMountAnim && opensAnimated ? "GREEN" : "RED",
        };
    },

    // Row 51: the run's corners at scroll 0 and the arms that run, where a scroll timeline
    // exists and where it does not.
    async "dock-cap"(page) {
        await open(page, "s=dock-cap");
        await sleep(800);
        return page.evaluate(() => {
            const run = document.querySelector('[data-k="dock"] .dock-run.is-active');
            const plate = document.querySelector('[data-k="dock"] .dock-plate');
            const cs = run ? getComputedStyle(run) : null;
            return {
                supports: CSS.supports("animation-timeline: --dock-run"),
                run: run ? [run.scrollLeft, run.scrollWidth, run.clientWidth] : null,
                startRadius: cs?.borderStartStartRadius,
                endRadius: cs?.borderStartEndRadius,
                runAnims: run ? run.getAnimations().map((a) => a.animationName) : null,
                plateAnims: plate ? plate.getAnimations().map((a) => a.animationName) : null,
            };
        });
    },

    // Row 54: which seated parts the dock clips to their content box.
    async capsule(page) {
        await open(page, "s=capsule");
        await sleep(500);
        return page.evaluate(() => {
            const read = (sel) => {
                const el = document.querySelector(sel);
                if (!el) return null;
                const cs = getComputedStyle(el);
                return { clip: cs.backgroundClip, bg: cs.backgroundColor, pad: cs.paddingInlineStart, cls: el.className.toString().slice(0, 90) };
            };
            return {
                toggle: read('[data-k="c-toggle"]'),
                button: read('[data-k="c-button"]'),
                icon: read('[data-k="c-icon"]'),
                tab: read('[data-k="c-tab"]'),
                segIndicator: read('[data-k="dock2"] .segmented-indicator'),
            };
        });
    },

    // Row 54 (the round-1 item): a 12-dot pager in a narrow row and a dock seat.
    async "pager-long"(page, m) {
        await open(page, `s=pager-long&w=${Math.min(300, Number(m.vp) - 64)}`);
        await sleep(600);
        return page.evaluate(() => {
            const r = (sel) => {
                const el = document.querySelector(sel);
                if (!el) return null;
                const b = el.getBoundingClientRect();
                return [Math.round(b.left), Math.round(b.right), Math.round(b.width)];
            };
            const de = document.documentElement;
            const dots = [...document.querySelectorAll('[data-k="pager"] .pager-dot')].map((d) => Math.round(d.getBoundingClientRect().width * 10) / 10);
            return {
                row: r('[data-k="row"]'),
                pager: r('[data-k="pager"]'),
                dotW: [Math.min(...dots), Math.max(...dots)],
                plate: r('[data-k="dock"] .dock-plate'),
                pager2: r('[data-k="pager2"]'),
                page: [de.scrollWidth, de.clientWidth],
            };
        });
    },

    // Row 60: the compact door's real hit area (hit-tested at its slop's edges), inside
    // a run that fits and a run that scrolls; the runs' scroll sizes on both axes.
    async compact(page) {
        await open(page, "s=compact");
        await sleep(900);
        return page.evaluate(() => {
            const probe = (sel, dockSel) => {
                const door = document.querySelector(sel);
                if (!door) return null;
                const b = door.getBoundingClientRect();
                const cx = b.left + b.width / 2;
                const cy = b.top + b.height / 2;
                const hits = (dx, dy) => !!document.elementFromPoint(cx + dx, cy + dy)?.closest(sel);
                const reach = (axis, sign) => {
                    let last = 0;
                    for (let d = 0; d <= 30; d += 0.5) {
                        if (axis === "x" ? hits(sign * d, 0) : hits(0, sign * d)) last = d;
                        else break;
                    }
                    return last;
                };
                const run = door.closest(".dock-run");
                return {
                    door: [Math.round(b.width * 10) / 10, Math.round(b.height * 10) / 10],
                    tapW: Math.round((reach("x", -1) + reach("x", 1)) * 10) / 10,
                    tapH: Math.round((reach("y", -1) + reach("y", 1)) * 10) / 10,
                    run: run ? { sw: run.scrollWidth, cw: run.clientWidth, sh: run.scrollHeight, ch: run.clientHeight, fits: run.closest(".glass-dock").hasAttribute("data-run-fits") } : null,
                };
            };
            const de = document.documentElement;
            return {
                coarse: matchMedia("(pointer: coarse)").matches,
                fitFirst: probe('[data-k="f0"]'),
                fitMid: probe('[data-k="f1"]'),
                capFirst: probe('[data-k="d0"]'),
                capMid: probe('[data-k="d2"]'),
                page: [de.scrollWidth, de.clientWidth],
            };
        });
    },

    // Row 62: a ruled surface under an ancestor that sets the grid's line.
    async "paper-anc"(page) {
        await open(page, "s=paper-anc");
        await sleep(300);
        return page.evaluate(() => {
            const g = document.querySelector('[data-k="grid-anc"]');
            const cs = getComputedStyle(g);
            return { line: cs.getPropertyValue("--paper-grid-line").trim().slice(0, 80), bg: cs.backgroundImage.slice(0, 120) };
        });
    },

    // Row 64a: a hover dock on a screen whose primary pointer hovers but which also has a
    // touch screen. A finger tap expands the dock; does the idle window still fold it?
    async "dock-hover"(page, m) {
        await open(page, "s=dock-hover");
        await sleep(600);
        const env = await page.evaluate(() => ({ hover: matchMedia("(hover: hover)").matches, coarseAny: matchMedia("(any-pointer: coarse)").matches }));
        const st = () => page.evaluate(() => (document.querySelector('[data-k="dock"]').classList.contains("expanded") ? "expanded" : "collapsed"));
        const at0 = await st();
        if (m.hybrid) await page.tap('[data-k="dock"] .dock-plate, [data-k="dock"]');
        else {
            await page.mouse.move(720, 450);
            const b = await page.locator('[data-k="dock"]').boundingBox();
            await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 });
        }
        await sleep(1200);
        const afterTap = await st();
        const hoverOnRoot = await page.evaluate(() => document.querySelector('[data-k="dock"]').matches(":hover"));
        if (!m.hybrid) {
            await page.mouse.move(720, 850, { steps: 4 });
        }
        await sleep(8500);
        const after9s = await st();
        return { env, at0, afterTap, hoverOnRoot, after9s };
    },

    // Row 146: a pointer press leaves no ring; Tab rings the focused end; the ring's
    // ink against the same pixels unfocused (its real ground) and against the page.
    async range(page, m) {
        await open(page, "s=range");
        await sleep(500);
        const thumbBox = (i) =>
            page.evaluate((i) => {
                const t = document.querySelectorAll('[data-k="range"] [role="slider"]')[i].getBoundingClientRect();
                const track = document.querySelector('[data-k="range"] .slider-track')?.getBoundingClientRect();
                return { x: t.x, y: t.y, w: t.width, h: t.height, track: track ? [track.y, track.height] : null };
            }, i);
        const ring = () =>
            page.evaluate(() => {
                const a = document.activeElement;
                const cs = getComputedStyle(a);
                return { role: a.getAttribute("role"), fv: a.matches(":focus-visible"), style: cs.outlineStyle, width: cs.outlineWidth, color: cs.outlineColor };
            });
        const b0 = await thumbBox(0);
        // a pointer press and release on the first end
        await page.mouse.move(b0.x + b0.w / 2, b0.y + b0.h / 2);
        await page.mouse.down();
        await sleep(80);
        await page.mouse.up();
        await sleep(300);
        const afterPress = await ring();
        await page.locator('[data-k="before"]').focus();
        await page.mouse.move(5, 5);
        await sleep(100);
        const pad = 8;
        const before = await shot(page, b0.x - pad, b0.y - pad, b0.w + 2 * pad, b0.h + 2 * pad);
        await page.keyboard.press("Tab");
        await sleep(250);
        const first = await ring();
        const after = await shot(page, b0.x - pad, b0.y - pad, b0.w + 2 * pad, b0.h + 2 * pad);
        // the ring's pixels: every pixel that changed by focus, outside the thumb's own box
        let best = null;
        let changed = 0;
        for (let yy = b0.y - pad; yy < b0.y + b0.h + pad; yy += 0.5)
            for (let xx = b0.x - pad; xx < b0.x + b0.w + pad; xx += 0.5) {
                const inside = xx >= b0.x && xx <= b0.x + b0.w && yy >= b0.y && yy <= b0.y + b0.h;
                if (inside) continue;
                const p0 = px(before, xx, yy);
                const p1 = px(after, xx, yy);
                if (Math.abs(p0[0] - p1[0]) + Math.abs(p0[1] - p1[1]) + Math.abs(p0[2] - p1[2]) < 12) continue;
                changed += 1;
                const c = contrast(p0, p1);
                if (!best || c > best.c) best = { c, ring: p1, ground: p0, at: [Math.round((xx - b0.x) * 2) / 2, Math.round((yy - b0.y) * 2) / 2] };
            }
        // the ground under the ring at the thumb's top centre and above the track
        const topGround = px(before, b0.x + b0.w / 2, b0.y - 3);
        const topRing = px(after, b0.x + b0.w / 2, b0.y - 3);
        await page.keyboard.press("Tab");
        await sleep(200);
        const second = await ring();
        return {
            thumb: [Math.round(b0.w), Math.round(b0.h)],
            track: b0.track ? b0.track.map((v) => Math.round(v)) : null,
            thumbTop: Math.round(b0.y),
            afterPress,
            first,
            second,
            ringPixels: changed,
            ringVsOwnGround: best,
            topCentre: { ring: topRing, ground: topGround, c: contrast(topRing, topGround) },
        };
    },

    // Row 52b: a press picks the first chip; its fill and its rim on every frame.
    async "chip-pick"(page) {
        await open(page, "s=chip-pick");
        await sleep(500);
        await page.evaluate(() => {
            const out = [];
            window.__samples = out;
            const t0 = performance.now();
            const tick = () => {
                const el = document.querySelector('[data-k="wake"]');
                const cs = getComputedStyle(el);
                out.push([Math.round(performance.now() - t0), cs.borderTopColor, cs.backgroundColor]);
                if (performance.now() - t0 < 600) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        await page.click('[data-k="wake"]');
        await sleep(800);
        const s = await page.evaluate(() => window.__samples);
        const runs = (k) => {
            const vals = s.map((r) => r[k]);
            const distinct = [...new Set(vals)];
            return { distinct: distinct.length, first: vals[0], last: vals.at(-1) };
        };
        const border = runs(1);
        const fill = runs(2);
        const borderChanged = border.first !== border.last;
        return { border, fill, frames: s.length, borderOneFrame: borderChanged && border.distinct === 2 };
    },

    // Row 64a: a popover in the dock closed while the pointer rests on the dock.
    async "dock-rest"(page) {
        await open(page, "s=dock-rest");
        await sleep(800);
        const dock = await page.locator('[data-k="dock"]').boundingBox();
        await page.mouse.move(dock.x + dock.width / 2, dock.y + dock.height / 2, { steps: 4 });
        await sleep(900);
        const t = await page.locator('[data-k="pop-trigger"]').boundingBox();
        await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 3 });
        await page.mouse.click(t.x + t.width / 2, t.y + t.height / 2);
        await sleep(700);
        const opened = await page.evaluate(() => !!document.querySelector('[data-k="pop-body"]'));
        await page.evaluate(() => window.__cr.closePop());
        const t0 = Date.now();
        const states = [];
        while (Date.now() - t0 < 8500) {
            await sleep(500);
            states.push(await page.evaluate(() => document.querySelector('[data-k="dock"]').classList.contains("expanded")));
        }
        const resting = await page.evaluate(() => document.querySelector('[data-k="dock"]').matches(":hover"));
        // then the pointer leaves: the window must still fold it
        await page.mouse.move(dock.x + dock.width / 2, 860, { steps: 4 });
        const t1 = Date.now();
        let foldAfterLeave = null;
        while (Date.now() - t1 < 9000) {
            await sleep(500);
            if (!(await page.evaluate(() => document.querySelector('[data-k="dock"]').classList.contains("expanded")))) {
                foldAfterLeave = Date.now() - t1;
                break;
            }
        }
        const folded = states.indexOf(false);
        return { opened, resting, states: states.map((v) => (v ? 1 : 0)).join(""), foldedAtMs: folded < 0 ? null : (folded + 1) * 500, foldAfterLeave };
    },

    // Row 146: the focused end's ring, around the whole thumb, against the same pixels
    // unfocused; and what a pointer press leaves on the thumb and the track.
    async "range-ring"(page, m) {
        await open(page, "s=range");
        await sleep(500);
        const geo = await page.evaluate(() => {
            const t = document.querySelectorAll('[data-k="range"] [role="slider"]')[0].getBoundingClientRect();
            return { x: t.x, y: t.y, w: t.width, h: t.height };
        });
        const cx = geo.x + geo.w / 2;
        const cy = geo.y + geo.h / 2;
        const pad = 10;
        const clip = [geo.x - pad, geo.y - pad, geo.w + 2 * pad, geo.h + 2 * pad];
        await page.locator('[data-k="before"]').focus();
        await page.mouse.move(5, 5);
        await sleep(150);
        const before = await shot(page, ...clip);
        await page.keyboard.press("Tab");
        await sleep(300);
        const after = await shot(page, ...clip);
        const r = geo.w / 2 + 3; // the band's centre: radius, offset 2, half of a 2px ring
        const cs = [];
        for (let a = 0; a < 360; a += 5) {
            const x = cx + r * Math.cos((a * Math.PI) / 180);
            const y = cy + r * Math.sin((a * Math.PI) / 180);
            cs.push([a, contrast(px(before, x, y), px(after, x, y))]);
        }
        const vals = cs.map(([, c]) => c).sort((p, q) => p - q);
        const under3 = cs.filter(([, c]) => c < 3).map(([a]) => a);
        // the pointer press
        await page.locator('[data-k="before"]').focus();
        await page.mouse.move(cx, cy);
        await page.mouse.down();
        await sleep(80);
        await page.mouse.up();
        await page.mouse.move(5, 5);
        await sleep(400);
        const pressed = await page.evaluate(() => {
            const a = document.activeElement;
            const track = document.querySelector('[data-k="range"] .slider-track');
            return {
                active: a.getAttribute("role"),
                fv: a.matches(":focus-visible"),
                thumbOutline: getComputedStyle(a).outlineStyle,
                trackShadow: getComputedStyle(track).boxShadow.slice(0, 60),
            };
        });
        const pressShot = await shot(page, ...clip);
        let pressRing = 0;
        for (let a = 0; a < 360; a += 5) {
            const x = cx + r * Math.cos((a * Math.PI) / 180);
            const y = cy + r * Math.sin((a * Math.PI) / 180);
            if (contrast(px(before, x, y), px(pressShot, x, y)) >= 1.5) pressRing += 1;
        }
        return {
            ringMin: vals[0],
            ringMedian: vals[Math.floor(vals.length / 2)],
            anglesUnder3: under3,
            pressed,
            pressRingAngles: pressRing,
        };
    },

    // Row 176: the Carousel's dots at the coarse minimum.
    async carousel(page) {
        await open(page, "s=carousel");
        await sleep(600);
        return page.evaluate(() => {
            const dots = [...document.querySelectorAll('[data-k="pager"] .pager-dot, [data-k="pager"] button')];
            const boxes = dots.map((d) => {
                const r = d.getBoundingClientRect();
                return [Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10];
            });
            const p = document.querySelector('[data-k="pager"]').getBoundingClientRect();
            return { n: dots.length, min: [Math.min(...boxes.map((b) => b[0])), Math.min(...boxes.map((b) => b[1]))], pager: [Math.round(p.left), Math.round(p.right)], vw: innerWidth };
        });
    },

    // Row 52a: the selectable chip's scale on a pick, every frame.
    async punch(page, m) {
        await open(page, "s=punch");
        await sleep(400);
        await armSampler(page, '[data-k="chip"]', "scale", 800);
        await page.click('[data-k="chip"]');
        await sleep(900);
        const s = await page.evaluate(() => window.__samples);
        const v = s.map(([, x]) => (x === "none" ? 1 : parseFloat(x)));
        const last = v.at(-1);
        const peak = Math.max(...v);
        const low = Math.min(...v);
        const span = last - 1;
        return {
            first: v[0],
            last,
            peak,
            low,
            overshootPct: span > 0 ? Math.round(((peak - last) / span) * 1000) / 10 : null,
            dipPct: span > 0 ? Math.round(((1 - low) / span) * 1000) / 10 : null,
            frames: s.length,
        };
    },
};

const PLAN = {
    chev: [
        { vp: "1440", scheme: "light" },
        { vp: "1440", scheme: "dark" },
        { vp: "1440", scheme: "light", motion: "reduce" },
        { vp: "390", scheme: "light" },
    ],
    floors: [{ vp: "1440" }, { vp: "390" }],
    "ind-pop": [{ vp: "1440" }, { vp: "390" }, { vp: "1440", scheme: "dark" }],
    disc: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }, { vp: "390", scheme: "dark" }],
    "dock-cap": [{ vp: "1440" }],
    capsule: [{ vp: "1440" }],
    "pager-long": [{ vp: "360" }, { vp: "390" }, { vp: "430" }],
    compact: [{ vp: "390" }, { vp: "360" }, { vp: "430" }, { vp: "1440" }],
    "paper-anc": [{ vp: "1440" }],
    "dock-hover": [{ vp: "1440", hybrid: true }, { vp: "1440" }],
    range: [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }, { vp: "1440", forced: true }],
    carousel: [{ vp: "390" }, { vp: "360" }],
    punch: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    "chip-pick": [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }],
    "dock-rest": [{ vp: "1440" }],
    "range-ring": [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }],
};

const launchOpts = { headless: true };
if (engine === "firefox" && variant === "no-timeline") launchOpts.firefoxUserPrefs = { "layout.css.scroll-driven-animations.enabled": false };
const browser = await { chromium, webkit, firefox }[engine].launch(launchOpts);
const results = [];
try {
    for (const label of LABELS) {
        LABEL = label;
        for (const cell of CELLS) {
            for (const m of PLAN[cell]) {
                if (m.hybrid && engine === "firefox") continue;
                const ctx = await browser.newContext(ctxOpts(m));
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const row = { label, cell, engine, variant: variant ?? null, ...m };
                const t0 = Date.now();
                try {
                    Object.assign(row, await cells[cell](page, m));
                } catch (e) {
                    row.verdict = "ERROR";
                    row.error = String(e).slice(0, 300);
                } finally {
                    row.ms = Date.now() - t0;
                    row.errors = errors.slice(0, 3);
                    await ctx.close();
                }
                results.push(row);
                const { label: _l, cell: _c, engine: _e, variant: _v, errors: _er, ms: _ms, ...rest } = row;
                console.log(`${engine} ${label} ${cell} ${JSON.stringify(m)} :: ${JSON.stringify(rest).slice(0, 900)}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
