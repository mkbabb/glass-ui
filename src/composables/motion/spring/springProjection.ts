import { SpringProgress } from "@mkbabb/keyframes.js";
import type { SpringPresetRow } from "./springPresets";

// LAW 0b — `settleBand` is a row property, so it is an OPTIONAL projection input:
// the table's rows carry their own band, and the Springs lab (which authors
// arbitrary pairs, off-table by design) falls through to the 2% default.
type SpringParameters = Pick<SpringPresetRow, "response" | "dampingFraction"> &
    Partial<Pick<SpringPresetRow, "settleBand">>;

/**
 * The band a sampled spring easing runs to. A script that plays the spring as a sampled
 * curve (`useElementMorph`) runs it until the spring is within a thousandth of its travel,
 * so the curve's last step into 1 is no larger than that.
 */
const EASING_SETTLE_BAND = 0.001;
/** The sample count of such a curve: its last sample sits at N / (N + 1) of the horizon. */
const EASING_SAMPLE_COUNT = 48;

const DEFAULT_SETTLE_BAND = 0.02;
const SETTLE_TICK_DT = 0.0005;
const SETTLE_MAX_SECONDS = 5;

/** The last time the step response is outside `band`, in seconds. */
function lastOutOfBand(
    pair: Pick<SpringPresetRow, "response" | "dampingFraction">,
    band: number,
): number {
    const spring = new SpringProgress(pair);
    spring.target = 1;
    let lastOutOfBand = 0;
    for (let t = SETTLE_TICK_DT; t < SETTLE_MAX_SECONDS; t += SETTLE_TICK_DT) {
        if (Math.abs(1 - spring.tickToTime(t)) >= band) {
            lastOutOfBand = t;
        }
    }
    spring.dispose();
    return lastOutOfBand;
}

/**
 * The row's settle over its OWN band (LAW 0b), rounded to the nearest 10 ms: the time
 * the job is seen to take. It is the `--spring-<name>-settle` clock, the length the row's
 * single `cubic-bezier()` is fitted over and played on, and an exit clock is its ratio.
 */
export function springBandSettleSeconds(parameters: SpringParameters): number {
    const { settleBand = DEFAULT_SETTLE_BAND, ...pair } = parameters;
    return Math.round((lastOutOfBand(pair, settleBand) * 1000) / 10) / 100;
}

/**
 * A sampled easing's horizon: the spring runs until it has settled within
 * `EASING_SETTLE_BAND`. The sampler places its last sample at N / (N + 1) of the horizon,
 * so the horizon is stretched by (N + 1) / N to put that sample inside the band, then
 * rounded up to 10 ms.
 */
export function springSettleDurationSeconds(parameters: SpringParameters): number {
    const { settleBand: _band, ...pair } = parameters;
    const last = lastOutOfBand(pair, EASING_SETTLE_BAND);
    const horizon = (last * (EASING_SAMPLE_COUNT + 1)) / EASING_SAMPLE_COUNT;
    return Math.ceil(horizon * 100 - 1e-9) / 100;
}
