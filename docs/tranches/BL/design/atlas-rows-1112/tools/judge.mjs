// The atlas-rows verdicts. Reads the witness readings of one engine on 11.1.1 (red) and
// on the cure (green), judges every cell by the row it witnesses, and prints a Markdown
// table: each cell's verdict on each tree and the reading that decides it.
//
// usage: node judge.mjs <red.json> <green.json> [<middle.json> [<middle label>,<cure label>]]
// With a middle reading (an earlier round's tree), the table judges only the cells that
// reading holds, on all three trees.
import { readFileSync } from "node:fs";

const [RED, GREEN, MID] = process.argv.slice(2, 5).map((f) => JSON.parse(readFileSync(f, "utf8")));
const [MID_LABEL, CURE_LABEL] = (process.argv[5] ?? "Round 2,Round 3").split(",");

// The alpha of a computed colour: rgb(), rgba() or color(srgb … / a).
const alpha = (c) => {
    if (!c) return null;
    const slash = c.match(/\/\s*([\d.]+)\s*\)$/);
    if (slash) return Number(slash[1]);
    const rgba = c.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);
    if (rgba) return Number(rgba[1]);
    return 1;
};
const near = (a, b, tol = 1) => Math.abs(a - b) <= tol;

// Each judge returns [pass, what it read].
const JUDGES = {
    print(c) {
        const p = c.print;
        const hidden = ["dock", "popover", "tooltip", "toast"].filter((k) => p.shown[k] === true);
        const ok = hidden.length === 0 && p.shown.card && p.shown.button && p.frost === 0 && p.shadow === 0 && alpha(p.cardBg) === 1;
        return [ok, `printed: ${hidden.length ? hidden.join(", ") : "none of the chrome"}; card alpha ${alpha(p.cardBg)}; frost ${p.frost}, shadow ${p.shadow}`];
    },
    "print-dialog": (c) => printModal(c),
    "print-sheet": (c) => printModal(c),
    toggle(c) {
        const ok = c.before.label === "Dark mode" && c.after.label === "Dark mode" && c.before.pressed === "false" && c.after.pressed === "true";
        return [ok, `"${c.before.label}" pressed ${c.before.pressed}, then "${c.after.label}" pressed ${c.after.pressed}`];
    },
    popover: (c) => popover(c),
    "popover-child": (c) => popover(c),
    "pop-touch"(c) {
        const say = (r) => (r.has ? `"${r.value}"${r.value ? (r.target ? " (mounted)" : " (gone)") : ""}` : "none");
        const taps = c.reopened.taps === 3 && c.outside.taps === 3;
        // The attribute names the panel exactly while it is up, whatever closes it.
        const names = (r) => (r.open ? r.has && r.target : !r.has);
        const ok =
            c.closed.coarse && c.opened.open && c.reopened.open && !c.closedAgain.open &&
            [c.closed, c.opened, c.closedAgain, c.reopened, c.outside].every(names) &&
            taps && c.opened.type === "button" && !c.opened.nested;
        return [ok, `coarse ${c.closed.coarse}; closed ${say(c.closed)}; tap open ${c.opened.open} ${say(c.opened)}; tap closed ${!c.closedAgain.open} ${say(c.closedAgain)}; tap outside closed ${!c.outside.open} ${say(c.outside)}; own click ran ${c.outside.taps} times for 3 taps; focus ${c.opened.focus}${c.hits ? `; the taps landed on ${[...new Set(c.hits)].join(", ")}` : ""}`];
    },
    "dlg-scroll"(c) {
        const arms = ["nonModal", "modal"].map((k) => c[k]);
        const ok = arms.every((a) => a.before.overscroll === "contain" && a.pageMovedBy === 0 && a.before.markerX === a.gutter.markerX);
        const [n, m] = arms;
        return [ok, `page moved ${n.pageMovedBy} px (modal={false}) and ${m.pageMovedBy} px (modal); overscroll ${m.before.overscroll}; page bar ${m.gutter.bar} px, content shift ${m.before.markerX - m.gutter.markerX} px`];
    },
    "dlg-pos"(c) {
        const ys = [c.yOpen, c.yEsc, c.yClose, c.yScrim];
        return [ys.every((y) => y === c.y0), `scrollY ${c.y0} before; ${ys.join(", ")} (open, Escape, close button, scrim)`];
    },
    "stack-dialog": (c) => stack(c),
    "stack-sheet": (c) => stack(c),
    "stack-drawer": (c) => stack(c),
    "stack-expand": (c) => stack(c),
    "stack-sibling": (c) => stack(c),
    button(c) {
        return [c.fine.sm === 36 && c.coarse.sm === 44, `sm ${c.fine.sm} px fine, ${c.coarse.sm} px coarse`];
    },
    select(c) {
        const arms = ["keys", "pointer", "touch"].filter((k) => c[k]);
        const bad = arms.filter((k) => c[k].scrollingFocus !== 0 || c[k].pageMin !== c[k].pageY0 || c[k].pageMax !== c[k].pageY0);
        return [bad.length === 0, arms.map((k) => `${k}: ${c[k].scrollingFocus} focus move${c[k].scrollingFocus === 1 ? "" : "s"} without preventScroll`).join("; ")];
    },
    selgroup(c) {
        const pick = c.after.page === c.before.page && c.after.outer === c.before.outer && c.after.run > c.before.run && c.after.selected === "Option 7";
        const arm = (a) => {
            const [start] = a.reads;
            const end = a.reads.at(-1);
            const still = a.reads.every((r) => r.page === start.page && r.outer === start.outer);
            const ok = still && end.focused === "Option 7" && end.selected === "Option 7" && end.inRun && end.run > start.run;
            const pageMax = Math.max(...a.reads.map((r) => r.page));
            const outerMax = Math.max(...a.reads.map((r) => r.outer));
            return [ok, `page max ${pageMax}, outer max ${outerMax}, run ${start.run}→${end.run}, focus ${end.focused}${end.inRun ? " in view in its run" : " out of its run's view"}, chosen ${end.selected}`];
        };
        const [keysOk, keysRead] = arm(c.keys);
        const [manualOk, manualRead] = arm(c.manual);
        return [
            pick && keysOk && manualOk,
            `pick: page ${c.before.page}→${c.after.page}, outer ${c.before.outer}→${c.after.outer}, run ${c.before.run}→${c.after.run}; keys: ${keysRead}; manual keys: ${manualRead}`,
        ];
    },
    table(c) {
        const widths = Object.keys(c);
        const fontOk = widths.every((w) => c[w].thFont >= 14);
        const heightOk = widths.every((w) => near(c[w].sortHeight, c[w].coarse ? 44 : 36, 0.5));
        const ringOk = c.fine.ring?.focused === true && c.fine.ring.inset === true;
        return [
            fontOk && heightOk && ringOk,
            `header ${widths.map((w) => `${c[w].thFont}`).join("/")} px; sort ${widths.map((w) => `${Math.round(c[w].sortHeight * 10) / 10}`).join("/")} px (${widths.join("/")}); ring ${c.fine.ring?.focused ? `offset ${c.fine.ring.offset}, width ${c.fine.ring.width}` : "not reached"}`,
        ];
    },
    "wrap-pane": (c) => noRun(c, true),
    "wrap-page": (c) => noRun(c, false),
    vstrip: (c) => noRun(c, false),
    "vstrip-pop": (c) => noRun(c, true),
    "shadow-pane": (c) => noRun(c, true),
    "body-scroll": (c) => noRun(c, false),
    "clip-page": (c) => noRun(c, false),
    "xhidden-page": (c) => noRun(c, false),
    "hrun-pane"(c) {
        const reads = c.keys.reads;
        const presses = reads.filter((r) => r.label === "press");
        const [start] = reads;
        const end = reads.at(-1);
        const still = reads.every((r) => r.page === start.page && r.pane === start.pane);
        const inRun = presses.every((r) => r.inRun);
        const ok = still && inRun && end.focused === "Option 7" && end.chosen === "Option 7";
        const seen = ["full", "partial", "hidden"].map((k) => `${presses.filter((r) => r.seen === k).length} ${k}`).join(", ");
        return [ok, `page max ${max(reads, "page")}, pane max ${max(reads, "pane")}, run ${start.run}→${end.run}; focus in its run at every press ${inRun}; through the pane: ${seen}; chosen ${end.chosen}`];
    },
    stack3(c) {
        const [z1, z2, z3] = c.opened.plates;
        const order = z1 < z2 && z2 < z3 && c.opened.scrims.length === 3;
        const peeled = c.peels.every((p, i) => p.after.open.length === 2 - i);
        const lock = c.opened.root === "hidden" && c.peels[0].after.root === "hidden" && c.peels[1].after.root === "hidden" && c.peels[2].after.root !== "hidden";
        const focus = c.peels.every((p) => p.during.inBelow && p.after.inBelow);
        const where = c.peels.map((p) => (p.after.onOpener ? "opener" : p.after.focus)).join(", ");
        return [order && peeled && lock && focus, `plates ${c.opened.plates.join("/")}, scrims ${c.opened.scrims.join("/")}; each Escape closes one ${peeled}; lock held to the last ${lock}; focus below during and after each exit ${focus} (after: ${where})`];
    },
    "sheet-sheet": (c) => stack(c),
    "sheet-dialog": (c) => stack(c),
    "pop-expand"(c) {
        const ok = c.opened.popover && !c.first.popover && c.first.figure === "expanded" && c.second.figure !== "expanded";
        return [ok, `first Escape: popover ${c.first.popover ? "open" : "closed"}, figure ${c.first.figure}, focus ${c.first.onTrigger ? "on its trigger" : c.first.focus}; second: figure ${c.second.figure}`];
    },
    "stack-dialog-keys": (c) => stack(c),
    "stack-sheet-keys": (c) => stack(c),
    "stack-expand-keys": (c) => stack(c),
    "sheet-full"(c) {
        const topOk = near(c.sheet.top, c.env, 1) && near(c.sheet.bottom, c.sheet.innerHeight, 1);
        const ok = topOk && c.ruleNamesTopInset;
        return [ok, `inset ${c.env} px; sheet top ${Math.round(c.sheet.top)} px, bottom ${Math.round(c.sheet.bottom)} of ${c.sheet.innerHeight}; rule reads the inset: ${c.ruleNamesTopInset}`];
    },
};

function printModal(c) {
    const p = c.print;
    const ok = p.plate === true && alpha(p.plateBg) === 1 && p.frost === 0 && p.shadow === 0 && alpha(p.scrimBg) === 0 && p.halo !== true;
    return [ok, `plate shown ${p.plate}, alpha ${alpha(p.plateBg)}; scrim alpha ${alpha(p.scrimBg)}; frost ${p.frost}, shadow ${p.shadow}`];
}

function popover(c) {
    const ok = !c.closed.has && c.opened.has && c.opened.target && !c.closedAgain.has;
    const say = (r) => (r.has ? `"${r.value}"${r.value ? (r.target ? " (mounted)" : " (gone)") : ""}` : "none");
    const place = c.opened.place ? `; panel ${c.opened.place.gap} px below, centre ${c.opened.place.dx} px off` : "";
    return [ok, `closed ${say(c.closed)}; open ${say(c.opened)}; closed again ${say(c.closedAgain)}${place}`];
}

const max = (reads, k) => Math.max(...reads.map((r) => r[k] ?? 0));

// A strip with no run of its own: each press moves focus, and chooses, the next item,
// and no focused item may be entirely hidden. With `pageStill` the page may not move
// (the strip's pane, or its popover, stands in view).
function noRun(c, pageStill) {
    const reads = c.keys.reads;
    const presses = reads.filter((r) => r.label === "press");
    const steps = presses.every((r, i) => r.index === i + 1 && r.chosen === r.focused);
    const hidden = presses.filter((r) => r.seen === "hidden").map((r) => r.focused);
    const full = presses.filter((r) => r.seen === "full").length;
    const still = !pageStill || reads.every((r) => r.page === reads[0].page);
    const pick = !c.pick || ["page", "pane", "body"].every((k) => (c.pick.after[k] ?? null) === (c.pick.before[k] ?? null));
    const pane = reads[0].pane == null ? "" : `, pane max ${max(reads, "pane")}`;
    const body = reads[0].body == null ? "" : `, body max ${max(reads, "body")}`;
    const arm = (k) => (c.pick.before[k] == null ? "" : `, ${k} ${c.pick.before[k]}→${c.pick.after[k]}`);
    const picked = c.pick ? `; pick ${c.pick.item} in view: page ${c.pick.before.page}→${c.pick.after.page}${arm("pane")}${arm("body")}` : "";
    return [
        steps && hidden.length === 0 && still && pick,
        `${full} of ${presses.length} focused items fully in view, ${hidden.length ? `${hidden.length} hidden (${hidden[0]} to ${hidden.at(-1)})` : "none hidden"}; page max ${max(reads, "page")}${pane}${body}; chosen follows focus ${steps}${picked}`,
    ];
}

function stack(c) {
    if (c.failed) return [false, c.failed];
    const b = c.both;
    const a = c.afterEsc;
    const scrim = b.scrimOverLower === "no scrim" || b.scrimOverLower.above;
    // Focus belongs in the lower surface from the start of the top's exit, not only after it.
    const focusOk = a.focusInLower && (!c.duringExit || c.duringExit.focusInLower);
    const ok = b.plateOverLower.above && scrim && !a.topOpen && a.lowerOpen && a.root === c.lowerOnly.root && focusOk;
    const during = c.duringExit ? `, ${c.duringExit.focusInLower ? "in the lower" : c.duringExit.focus} during the exit` : "";
    return [
        ok,
        `top plate over lower ${b.plateOverLower.above}, top scrim over lower ${scrim}; after Escape top ${a.topOpen ? "open" : "closed"}, lower ${a.lowerOpen ? "open" : "closed"}, lock ${c.lowerOnly.root}→${a.root}; focus ${a.focusInLower ? `in the lower (${a.focus.split(".")[0]})` : a.focus}${during}`,
    ];
}

const rows = [];
let unjudged = 0;
for (const name of Object.keys(JUDGES)) {
    if (MID && !MID.cells[name]) continue;
    const judge = (cell) => {
        if (!cell) return ["not read", ""];
        if (cell.failed) return ["failed", cell.failed.split("\n")[0].slice(0, 80)];
        const [ok, read] = JUDGES[name](cell);
        return [ok ? "GREEN" : "RED", read];
    };
    const [rv, rr] = judge(RED.cells[name]);
    const [gv, gr] = judge(GREEN.cells[name]);
    if (gv !== "GREEN") unjudged += 1;
    if (MID) {
        const [mv, mr] = judge(MID.cells[name]);
        rows.push(`| ${name} | ${rv} | ${rr} | ${mv} | ${mr} | ${gv} | ${gr} |`);
    } else rows.push(`| ${name} | ${rv} | ${rr} | ${gv} | ${gr} |`);
}
console.log(`${RED.engine} ${RED.version}\n`);
console.log(
    MID
        ? `| Cell | 11.1.1 | Reading | ${MID_LABEL} | Reading | ${CURE_LABEL} | Reading |\n|---|---|---|---|---|---|---|`
        : "| Cell | 11.1.1 | Reading | Cure | Reading |\n|---|---|---|---|---|",
);
console.log(rows.join("\n"));
if (unjudged) console.log(`\n${unjudged} cell(s) not GREEN on the cure.`);
