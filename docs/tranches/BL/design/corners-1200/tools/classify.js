// classify.js — the corner census's classifier, evaluated in the page. It returns a function
// `(want) => rows`: every element of the page that a role claims, with its role, the value
// that role wants (`want` overrides it, as the theme cell does), its box, its four corners,
// its outer shadow layers when it is a surface, and whether it holds. Elements inside a
// dock are listed with `dock: true` and not judged (the dock's seats are the dock
// redesign's). Any other element with a corner is listed under `other` with its value, so
// a corner no role claims is still in the record.
// Round 3: a list row (a menu row, a Command row, a Select option) is its own role, `row`.
// It wants the control corner bounded by the relay at its place: min(control, the relay's
// value), the relay read by a probe box beside the row that draws
// max(--radius-floor, --radius-ctx - --radius-inset), so the census reads the bound the
// engine resolves (4 in a menu, 6 in a Select's list, the control corner on the page).
(() => {
    const ROLES = [
        {
            role: "control",
            sel: [
                ".button",
                ".toggle-group__item",
                ".segmented-tab",
                ".segmented-tabs:not(.segmented-tabs--underline) .segmented-indicator",
                ".field-control",
                "[data-slot=select-trigger]",
                ".glass-chip:not(.glass-chip--cell)",
                ".input-pill",
                ".sortable-handle",
                "[data-slot=dialog-close]",
                ".configurator-preset-chip",
                ".data-table-sort",
            ],
            want: 6,
        },
        {
            role: "row",
            sel: [".interactive-item:not([role=option])", ".command__item", "[data-slot=select-viewport] [role=option]"],
            want: "relay",
        },
        {
            role: "surface",
            sel: [
                ".card",
                "[data-slot=dialog-content]",
                "[data-slot=sheet-content]",
                "[data-slot=popover-content]",
                "[data-slot=menu-content]",
                "[data-slot=select-content]",
                "[data-slot=tooltip-content]",
                "[data-slot=toast]",
                ".glass-chip--cell",
                "[class~=rounded-card]",
                "[class~=rounded-panel]",
                "[class~=rounded-surface]",
                "[class~=rounded-dialog]",
            ],
            want: 10,
        },
        {
            role: "mark",
            sel: ["[data-slot=badge]", ".kbd", ".checkbox > .control-bit__face", ".metric[data-loading] .metric__value"],
            want: 4,
        },
        {
            role: "round",
            sel: [
                ".slider-track",
                ".slider-range",
                ".slider-thumb",
                ".pager-dot",
                ".glass-pager-ring",
                ".switch__thumb",
                ".radio-group__dot",
                ".avatar[data-shape=circle] .avatar__identity",
            ],
            want: "round",
        },
    ];
    const pxOf = (v, w, h) => (v.endsWith("%") ? (parseFloat(v) / 100) * Math.min(w, h) : parseFloat(v));
    // Outer shadow layers that paint: not inset, a colour with alpha, and some offset,
    // blur or spread.
    const outerLayers = (bs) => {
        if (!bs || bs === "none") return 0;
        const layers = [];
        let depth = 0;
        let cur = "";
        for (const ch of bs) {
            if (ch === "(") depth++;
            else if (ch === ")") depth--;
            if (ch === "," && depth === 0) {
                layers.push(cur.trim());
                cur = "";
            } else cur += ch;
        }
        layers.push(cur.trim());
        let n = 0;
        for (const l of layers) {
            if (/\binset\b/.test(l)) continue;
            const color = l.match(/(?:rgba?|oklab|oklch|lab|lch|color|hsla?)\([^)]*\)|transparent/);
            if (!color || color[0] === "transparent") continue;
            const c = color[0];
            const alpha = c.match(/\/\s*([\d.]+%?)\s*\)$/) ?? (c.startsWith("rgba") ? c.match(/,\s*([\d.]+)\s*\)$/) : null);
            if (alpha && parseFloat(alpha[1]) === 0) continue;
            const lens = l.replace(c, "").match(/-?[\d.]+px/g) ?? [];
            if (lens.every((x) => parseFloat(x) === 0)) continue;
            n++;
        }
        return n;
    };
    return (wantOverride = {}) => {
        const claimed = new Set();
        const rows = [];
        for (const { role, sel, want: w0 } of ROLES) {
            const want0 = wantOverride[role] ?? w0;
            for (const el of document.querySelectorAll(sel.join(","))) {
                if (claimed.has(el)) continue;
                claimed.add(el);
                const b = el.getBoundingClientRect();
                if (b.width < 1 || b.height < 1) continue;
                const cs = getComputedStyle(el);
                if (cs.visibility === "hidden" || cs.display === "none") continue;
                const raw = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
                const r = raw.map((v) => Math.min(pxOf(v.split(" ")[0], b.width, b.height), Math.min(b.width, b.height) / 2));
                const dock = !!el.closest(".glass-dock");
                let want = want0;
                let relay = null;
                if (want0 === "relay") {
                    const probe = document.createElement("div");
                    probe.style.cssText = "position:absolute;visibility:hidden;inline-size:100px;block-size:100px;border-radius:max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))";
                    el.parentElement.appendChild(probe);
                    relay = parseFloat(getComputedStyle(probe).borderTopLeftRadius);
                    probe.remove();
                    // An option's plate corner less the list's inset is its own relay.
                    const ctl = wantOverride.control ?? 6;
                    want = el.matches("[role=option]") && el.closest("[data-slot=select-viewport]") ? Math.min(ctl, Math.max(wantOverride.mark ?? 4, parseFloat(getComputedStyle(el.closest("[data-slot=select-content]")).borderTopLeftRadius) - (b.left - el.closest("[data-slot=select-content]").getBoundingClientRect().left))) : Math.min(ctl, relay);
                }
                let ok;
                if (want === "round") ok = r.every((x) => x >= Math.min(b.width, b.height) / 2 - 0.5 || Math.abs(x - 16) < 0.5);
                else if (role === "surface") ok = Math.abs(Math.max(...r) - Math.min(want, Math.min(b.width, b.height) / 2)) < 0.5;
                else ok = r.every((x) => Math.abs(x - Math.min(want, Math.min(b.width, b.height) / 2)) < 0.5);
                const row = {
                    role,
                    relay,
                    want,
                    cls: (el.getAttribute("class") ?? "").split(/\s+/).slice(0, 3).join("."),
                    slot: el.getAttribute("data-slot") ?? "",
                    cell: el.getAttribute("data-cell") ?? el.closest("[data-cell]")?.getAttribute("data-cell") ?? "",
                    shape: el.getAttribute("data-shape") ?? "",
                    w: Math.round(b.width),
                    h: Math.round(b.height),
                    r: r.map((x) => Math.round(x * 100) / 100),
                    dock,
                    ok: dock ? null : ok,
                };
                if (role === "surface") row.outer = outerLayers(cs.boxShadow);
                rows.push(row);
            }
        }
        const other = {};
        for (const el of document.querySelectorAll("body *")) {
            if (claimed.has(el)) continue;
            const b = el.getBoundingClientRect();
            if (b.width < 1 || b.height < 1) continue;
            const cs = getComputedStyle(el);
            const v = cs.borderTopLeftRadius;
            if (v === "0px" || cs.display === "none") continue;
            const r = Math.min(pxOf(v.split(" ")[0], b.width, b.height), Math.min(b.width, b.height) / 2);
            const round = r >= Math.min(b.width, b.height) / 2 - 0.5;
            const key = `${(el.getAttribute("class") ?? el.tagName.toLowerCase()).split(/\s+/).slice(0, 2).join(".")}|${round ? "round" : Math.round(r * 10) / 10}`;
            other[key] = (other[key] ?? 0) + 1;
        }
        return { rows, other };
    };
})();
