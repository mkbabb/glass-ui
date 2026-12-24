// A control's coarse target is an area around it: the control keeps its size, a finger lands
// 22px from its centre, and the area adds nothing to a scroller.
import { matrix, run } from "./lib.mjs";
const read = (page) => page.evaluate(() => {
    const out = {};
    for (const s of document.querySelectorAll("[data-hit]")) {
        const e = s.querySelector("[data-control-target]"); if (!e) { out[s.dataset.hit] = null; continue; }
        s.scrollIntoView({ block: "center" });
        const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
        const at = (dx, dy) => { const t = document.elementFromPoint(x + dx, y + dy); return !!t && (e === t || e.contains(t)); };
        // Within a scroller's own box the points past it are cut, so the hits are read with it let out.
        const o = s.style.overflow; s.style.overflow = "visible";
        out[s.dataset.hit] = { w: +r.width.toFixed(1), h: +r.height.toFixed(1), hits: [[0, -21], [0, 21], [Math.min(-21, -r.width / 2 + 1), 0], [Math.max(21, r.width / 2 - 1), 0]].map(([a, b]) => at(a, b)) };
        s.style.overflow = o;
        out[s.dataset.hit].over = [s.scrollWidth - s.clientWidth, s.scrollHeight - s.clientHeight];
    }
    const own = document.querySelector("[data-p=own]").getBoundingClientRect(); out.own = [own.width, own.height];
    return out;
});
await run("hit", matrix((o, id) => [[`hit ${id}`, { ...o, q: "s=hit" }, async (page) => {
    const d = await read(page); const k = Object.entries(d).filter(([n]) => n !== "own");
    const small = { button: [null, 28], icon: [28, 28], select: [null, 28], timeline: [24, 24] };
    const ok = k.length === 7 && k.every(([n, v]) => v && v.over.every((x) => x <= 0) && (!o.touch || v.hits.every(Boolean)) && (n in small ? (small[n][0] === null || v.w === small[n][0]) && v.h === small[n][1] : true));
    return [ok && (o.touch ? d.own[0] === 44 && d.own[1] === 44 : d.own[1] < 44), d];
}]]));
