// A scrolling run rests a seat centred wherever it can scroll to centre it, and flush on
// its end seat at either end, and its open seat leaves its neighbours a peek.
//
// The run is the engine's snap scroller (run.css), so where a seat can rest is the
// engine's reading of the stylesheet: each seat's snap position puts its centre on the
// port's, clamped to the scroll range, and the open seat gives way to a pitch of its
// neighbours. The run takes no room at its ends, scrolling or not: room there let the end
// seats centre, and at rest it showed as empty plate beside an end seat. A REAL ENGINE,
// because happy-dom lays nothing out. The page is run.css's source bytes on a bare open
// run (`is-active`; a folded one clips) with the readings the dock's measure writes: the
// port (`--_dock-run-port`) and the seats beside the open one (`--_dock-run-beside`).

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const RUN = readFileSync("src/components/dock/styles/run.css", "utf8");
const SEAT = 24;
const PITCH = 52;
const GAP = 8;
/** Seven seats, the fourth open (`aria-current`): three pitches, 148 px, by the stylesheet. */
const SEATS = 7;
const OPEN = 3;
/** The ring's reserve (`--dock-ring-reserve` below): the run's padding at each end. */
const RESERVE = 4;

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await engine.launch();
    page = await browser.newPage();
    const seats = Array.from({ length: SEATS }, (_, i) =>
        i === OPEN ? `<button aria-current="true"></button>` : `<button style="inline-size: ${SEAT}px"></button>`,
    ).join("");
    await page.setContent(
        `<style>${RUN}</style>` +
            `<style>.glass-dock { --dock-control-size: 44px; --dock-ring-reserve: 4px; }` +
            `.dock-layers { display: flex; }` +
            `.dock-run { display: flex; flex: 1 1 auto; }` +
            `.dock-run > button { flex: 0 0 auto; block-size: 44px; padding: 0; border: 0; }</style>` +
            `<div class="glass-dock"><div class="dock-layers"><div class="dock-run is-active">${seats}</div></div></div>`,
    );
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** Lays the run out in `dir` in a `port`-px phone port with the measure's readings, or as
 *  a run that fits. */
async function lay(dir: "ltr" | "rtl", port = 167, fits = false) {
    await page.evaluate(
        ({ dir, port, fits, open }) => {
            const dock = document.querySelector<HTMLElement>(".glass-dock")!;
            const layers = dock.querySelector<HTMLElement>(".dock-layers")!;
            const run = dock.querySelector<HTMLElement>(".dock-run")!;
            dock.dir = dir;
            // The run hands its 4 px reserve back past its slot at each end (run.css), so its
            // port is the slot and the two reserves.
            layers.style.inlineSize = `${port - 8}px`;
            dock.toggleAttribute("data-run-fits", fits);
            for (const name of ["--_dock-run-port", "--_dock-run-beside"]) {
                dock.style.removeProperty(name);
            }
            const seats = [...run.children] as HTMLElement[];
            const span =
                Math.max(...seats.map((s) => s.offsetLeft + s.offsetWidth)) - Math.min(...seats.map((s) => s.offsetLeft));
            const beside = span - seats[open]!.offsetWidth;
            dock.style.setProperty("--_dock-run-port", `${run.clientWidth}px`);
            dock.style.setProperty("--_dock-run-beside", `${Math.min(run.clientWidth, beside)}px`);
        },
        { dir, port, fits, open: OPEN },
    );
}

/** Writes seat `i`'s centred offset, plus `off`, to the run (the engine clamps it to the
 *  range) and reads, once the engine has snapped, where each seat's centre stands from the
 *  port's, how much of each seat the port shows, the empty plate at each side of the port
 *  (from its edge to the nearest seat's), the offset, and the offset seat `i` centred asks
 *  for clamped to the run's range, which runs to −max right to left. */
async function restAt(i: number, off = 0) {
    return page.evaluate(async ({ i, off }) => {
        const run = document.querySelector<HTMLElement>(".dock-run")!;
        const port = run.getBoundingClientRect();
        const seats = [...run.children] as HTMLElement[];
        const centres = () =>
            seats.map((s) => {
                const b = s.getBoundingClientRect();
                return b.left + b.width / 2 - (port.left + port.width / 2);
            });
        // Where each seat would rest centred, from the offsets now.
        const at = centres().map((c) => run.scrollLeft + c);
        const max = run.scrollWidth - run.clientWidth;
        const [lo, hi] = getComputedStyle(run).direction === "rtl" ? [-max, 0] : [0, max];
        const asked = at[i]! + off;
        run.scrollLeft = asked;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const boxes = seats.map((s) => s.getBoundingClientRect());
        const shows = boxes.map((b) => Math.max(0, Math.min(b.right, port.right) - Math.max(b.left, port.left)));
        return {
            offsets: centres(),
            shows,
            widths: boxes.map((b) => b.width),
            open: seats[3]!.getBoundingClientRect().width,
            pos: run.scrollLeft,
            lo,
            hi,
            clamped: Math.min(Math.max(asked, lo), hi),
            blank: {
                left: Math.min(...boxes.map((b) => b.left)) - port.left,
                right: port.right - Math.max(...boxes.map((b) => b.right)),
            },
        };
    }, { i, off });
}

describe.each(["ltr", "rtl"] as const)("a run that scrolls, %s", (dir) => {
    // In the 167 px port seat 3 (the open one) centres and the others rest flush at an end;
    // in the 137 px port seats 2 to 4 centre.
    describe.each([167, 137])("in a %i px port", (port) => {
        it.each(Array.from({ length: SEATS }, (_, i) => i))(
            "rests seat %i centred where the run can scroll to centre it, and flush at an end where it cannot",
            async (i) => {
                await lay(dir, port);
                const r = await restAt(i);
                const why = `seat ${i} at ${r.offsets[i]}, pos ${r.pos} in ${r.lo}..${r.hi}, blank ${JSON.stringify(r.blank)}`;
                expect(Math.abs(r.pos - r.clamped), why).toBeLessThanOrEqual(1);
                if (r.clamped > r.lo + 1 && r.clamped < r.hi - 1) {
                    expect(Math.abs(r.offsets[i]!), why).toBeLessThanOrEqual(1);
                    return;
                }
                // Flush at an end: the end seat there is whole, beside the reserve, with no
                // empty plate past it. The low end of the range shows the run's left end,
                // its first seat left to right and its last right to left.
                const low = r.clamped <= r.lo + 1;
                const k = low === (dir === "ltr") ? 0 : SEATS - 1;
                expect(r.shows[k], why).toBeCloseTo(r.widths[k]!, 0);
                expect(Math.abs(r.blank[low ? "left" : "right"] - RESERVE), why).toBeLessThanOrEqual(1);
            },
        );
    });

    it("snaps a rest off the open seat to a seat centred or the run flush at an end", async () => {
        await lay(dir);
        const r = await restAt(OPEN, 30);
        const nearest = Math.min(...r.offsets.map((o) => Math.abs(o)));
        const flush = Math.min(Math.abs(r.pos - r.lo), Math.abs(r.pos - r.hi));
        expect(Math.min(nearest, flush), `offsets ${r.offsets.map((o) => o.toFixed(1))}, pos ${r.pos}`).toBeLessThanOrEqual(1);
    });

    // The open seat is the port less a pitch, so a centred open seat shows half a pitch
    // less the gap of each neighbour, on a 390 px phone's port and a 360 px one's.
    it.each([167, 137])("in a %i px port the open seat leaves its neighbours a peek", async (port) => {
        await lay(dir, port);
        const r = await restAt(OPEN);
        expect(r.open).toBeCloseTo(port - PITCH, 0);
        expect(Math.abs(r.offsets[OPEN]!)).toBeLessThanOrEqual(1);
        expect(r.shows[OPEN - 1]!).toBeGreaterThanOrEqual(PITCH / 2 - GAP - 1);
        expect(r.shows[OPEN + 1]!).toBeGreaterThanOrEqual(PITCH / 2 - GAP - 1);
    });
});

// The run's two end boxes are the reserve whether its seats scroll or fit.
it.each([
    ["scrolls", 167, false],
    ["fits", 600, true],
] as const)("a run that %s takes no room at its ends", async (_how, port, fits) => {
    await lay("ltr", port, fits);
    const ends = await page.evaluate(() => {
        const run = document.querySelector(".dock-run")!;
        return [getComputedStyle(run, "::before").inlineSize, getComputedStyle(run, "::after").inlineSize];
    });
    expect(ends).toEqual([`${RESERVE}px`, `${RESERVE}px`]);
});

// A plain run (`run="plain"`) scrolls nothing: whatever the measure wrote, its open seat
// keeps its three pitches.
it("a plain run keeps its open seat whole", async () => {
    await lay("ltr");
    const open = await page.evaluate(() => {
        const dock = document.querySelector<HTMLElement>(".glass-dock")!;
        const run = dock.querySelector<HTMLElement>(".dock-run")!;
        dock.dataset.run = "plain";
        try {
            return run.children[3]!.getBoundingClientRect().width;
        } finally {
            delete dock.dataset.run;
        }
    });
    expect(open).toBeCloseTo(3 * PITCH - GAP, 0);
});
