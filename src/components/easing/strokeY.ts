/**
 * The height of a plotted curve at `x`, in the plot's SVG space, read off its path `d`.
 *
 * It reads the absolute commands a curve is plotted with (`M`, `L`, `H`, `V` and `C`); a
 * path holding any other gives `null`, as does an `x` the path never reaches. Where a
 * staircase rises at `x`, the answer is the tread it rises to.
 */
export function strokeY(d: string, x: number): number | null {
    let px = 0;
    let py = 0;
    let found: number | null = null;
    for (const [, cmd, args] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*(?:e-?\d+[^a-zA-Z]*)*)/g)) {
        const n = (args!.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? []).map(Number);
        const size = { M: 2, L: 2, H: 1, V: 1, C: 6 }[cmd!];
        if (!size || n.length === 0 || n.length % size) return null;
        for (let i = 0; i < n.length; i += size) {
            const nx = cmd === "V" ? px : cmd === "H" ? n[i]! : n[i + size - 2]!;
            const ny = cmd === "H" ? py : n[i + size - 1]!;
            // A move draws nothing, but a second pair after it is a line.
            const draws = cmd !== "M" || i > 0;
            if (draws && nx === px && x === px && found !== null) found = ny;
            if (draws && nx > px && x >= px && x <= nx) {
                let t = (x - px) / (nx - px);
                if (cmd === "C") {
                    let lo = 0;
                    let hi = 1;
                    for (let step = 0; step < 30; step++) {
                        t = (lo + hi) / 2;
                        if (cubic(px, n[i]!, n[i + 2]!, nx, t) < x) lo = t;
                        else hi = t;
                    }
                    found = cubic(py, n[i + 1]!, n[i + 3]!, ny, t);
                } else found = py + (ny - py) * t;
            }
            px = nx;
            py = ny;
        }
    }
    return found;
}

const cubic = (a: number, b: number, c: number, d: number, t: number): number =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
