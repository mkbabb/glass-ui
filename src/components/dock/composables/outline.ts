// The outline of a dock's glass: one closed path round every piece it stands in. Two pieces
// near each other are one shape with a waist, a fillet that touches both round ends; apart, the
// waist thins to a neck and lets go, and each end draws back the tip it is left with.
//
// The path is the same commands in the same order for every state of the same pieces, so one
// drawing can become another; what a state does not need has no length.
/** `[left, top, right, bottom]`, px. */
export type Box = [number, number, number, number];

/** The fillet's radius as a neck lets go (nearer, it is up to 9 px wider, so a waist is soft),
 *  and the gap at which the tips are back. */
const FILLET = 5;
const TIP = 11;

/** `pieces` in order along the dock, all of one cross size; `corner` the radius of an end;
 *  `inset` draws the parallel line that far inside; `x`, `y` is where the path's zero lies. */
export function outline(pieces: readonly Box[], corner: number, vertical: boolean, inset = 0, x = 0, y = 0): string {
    const k = vertical ? 1 : 0;
    const [zu, zv] = vertical ? [y, x] : [x, y];
    const top = pieces[0]![1 - k]! + inset - zv;
    const axis = (pieces[0]![1 - k]! + pieces[0]![3 - k]!) / 2 - zv;
    const spans = pieces.map((p) => [p[k]! + inset - zu, Math.max(p[k + 2]! - inset, p[k]! + inset + 1) - zu] as const);
    const r = Math.min(corner - inset, axis - top, ...spans.map(([a, b]) => (b - a) / 2));
    const thin = FILLET + inset;
    const deep = top + r;
    const letGo = 2 * (Math.sqrt(r * r + 2 * r * thin) - r);
    const upper: number[][] = [];
    /** An arc as one cubic: centre, radius, from one angle to another. */
    const arc = (cx: number, cy: number, q: number, a: number, b: number): void => {
        const h = (4 / 3) * Math.tan((b - a) / 4) * q;
        const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
        upper.push([cx + q * ca - h * sa, cy + q * sa + h * ca, cx + q * cb + h * sb, cy + q * sb - h * cb, cx + q * cb, cy + q * sb]);
    };
    const line = (u: number, v: number): void => void upper.push([u, v]);
    const [first, last] = [spans[0]!, spans.at(-1)!];
    line(first[0], deep);
    arc(first[0] + r, deep, r, Math.PI, 1.5 * Math.PI);
    for (let i = 1; i < spans.length; i++) {
        const a = spans[i - 1]![1] - r;
        const b = Math.max(a, spans[i]![0] + r);
        line(a, top);
        const [gap, mid] = [b - a - 2 * r, (a + b) / 2];
        const joined = gap < letGo;
        const f = thin + Math.min(9, 0.6 * Math.max(0, -gap));
        const q = joined ? f : thin * Math.max(0, 1 - (gap - letGo) / (TIP + 2 * inset - letGo)) ** 2;
        // The fillet's centre: over the middle while joined, over its own tip after.
        const out = joined ? mid - a : Math.sqrt(r * r + 2 * r * q);
        const up = joined ? Math.sqrt((r + f) ** 2 - out ** 2) : q;
        const lean = Math.atan2(-up, out);
        const [ends, foot] = [[a + out, b - out], joined ? deep - up + f : axis];
        arc(a, deep, r, -Math.PI / 2, lean);
        arc(ends[0]!, deep - up, q, lean + Math.PI, Math.PI / 2);
        line(ends[0]!, foot);
        line(ends[1]!, foot);
        line(ends[1]!, deep - up + q);
        arc(ends[1]!, deep - up, q, Math.PI / 2, -lean);
        arc(b, deep, r, -Math.PI - lean, -Math.PI / 2);
    }
    line(last[1] - r, top);
    arc(last[1] - r, deep, r, -Math.PI / 2, 0);

    const put = (c: readonly number[], flip: boolean): string => {
        const out: string[] = [];
        for (let i = 0; i < c.length; i += 2) {
            const [u, v] = [c[i]!, flip ? 2 * axis - c[i + 1]! : c[i + 1]!];
            out.push(...(vertical ? [v, u] : [u, v]).map((n) => n.toFixed(2)));
        }
        return `${c.length === 2 ? "L" : "C"}${out.join(" ")}`;
    };
    // The lower half is the upper one mirrored and walked back.
    const lower: number[][] = [];
    for (let i = upper.length - 1; i > 0; i--) {
        const [c, was] = [upper[i]!, upper[i - 1]!.slice(-2)];
        lower.push(c.length === 2 ? was : [c[2]!, c[3]!, c[0]!, c[1]!, ...was]);
    }
    const end = upper.at(-1)!.slice(-2);
    return `M${put(upper[0]!, false).slice(1)}${upper.slice(1).map((c) => put(c, false)).join("")}${put(end, true)}${lower.map((c) => put(c, true)).join("")}Z`;
}
