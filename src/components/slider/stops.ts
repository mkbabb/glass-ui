/** One value a stepped Slider can rest on. */
export interface SliderStop {
    value: number;
    /** From 0, at `min`. */
    index: number;
    /** Its place between `min` and `max`, from 0 to 1. */
    position: number;
}

/** The most stops `"auto"` takes: 16 at the medium size are 328px, a phone's card. */
const AUTO_MOST = 16;

const decimals = (n: number): number => (String(n).split(".")[1] ?? "").length;

/** The values a Slider can rest on, as reka rounds them; none where the Slider draws no
 *  stops. `"auto"` takes a range its step cuts into whole steps, 16 stops or fewer. */
export function resolveStops(
    asked: boolean | "auto" | "fill",
    min: number,
    max: number,
    step: number,
): SliderStop[] {
    const steps = (max - min) / step;
    if (!asked || !Number.isFinite(steps) || !(step > 0) || !(steps > 0)) return [];
    // 0 to 1.5 by 0.1 is 15.000000000000002 steps.
    const whole = Math.abs(steps - Math.round(steps)) < 1e-6;
    const last = whole ? Math.round(steps) : Math.ceil(steps);
    if (last < 1 || (asked === "auto" && (!whole || last >= AUTO_MOST))) return [];
    return Array.from({ length: last + 1 }, (_, index) => {
        const at = Number((min + index * step).toFixed(decimals(step)));
        const value = Math.min(max, Math.max(min, at));
        return { value, index, position: (value - min) / (max - min) };
    });
}

/** The pitch at which no two words come within `gap` of each other, or 0 for no words. The
 *  first and the last stand flush with the band's ends, any other is centred on its stop,
 *  and an end's stop is half the band (`band` thick) in from that end. */
export function wordPitch(
    words: readonly { at: number; width: number }[],
    cuts: number,
    band: number,
    gap: number,
): number {
    const reach = (word: { at: number; width: number }, inward: boolean): number =>
        inward ? word.width - band / 2 : word.width / 2;
    let pitch = 0;
    for (let i = 1; i < words.length; i++) {
        const [a, b] = [words[i - 1], words[i]];
        const need = reach(a, a.at === 0) + reach(b, b.at === 1) + gap;
        pitch = Math.max(pitch, need / ((b.at - a.at) * cuts));
    }
    return Math.ceil(pitch);
}

/** The words to leave out so that no two left come within `gap`: every second is kept,
 *  or every third, and so on, with the last always, until those kept stand clear. */
export function fitWords(
    words: readonly { index: number; start: number; end: number }[],
    gap: number,
): Set<number> {
    // Half a pixel for a pitch rounded to the device's.
    const clear = (a: { start: number; end: number }, b: { start: number; end: number }): boolean =>
        Math.max(a.start, b.start) - Math.min(a.end, b.end) >= gap - 0.5;
    const last = words.length - 1;
    for (let every = 1; every <= last; every++) {
        const kept = words.filter((_, i) => i < last && i % every === 0);
        if (kept.length > 1 && !clear(kept[kept.length - 1], words[last])) kept.pop();
        kept.push(words[last]);
        if (kept.every((word, i) => i === 0 || clear(kept[i - 1], word)))
            return new Set(words.filter((word) => !kept.includes(word)).map((word) => word.index));
    }
    return new Set(words.slice(0, -1).map((word) => word.index));
}
