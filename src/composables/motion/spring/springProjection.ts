import {
    SpringProgress,
    springLinearStops,
    springTimingFunction,
    type TimingFunction,
} from "@mkbabb/keyframes.js";
import type { SpringPresetRow } from "./springPresets";

// LAW 0b — `settleBand` is a row property, so it is an OPTIONAL projection input:
// the table's rows carry their own band, and the Springs lab (which authors
// arbitrary pairs, off-table by design) falls through to the 2% default.
type SpringParameters = Pick<SpringPresetRow, "response" | "dampingFraction"> &
    Partial<Pick<SpringPresetRow, "settleBand">>;

/** Internal projection shared by token generation and the Springs lab. */
export interface SpringProjection {
    readonly settleSeconds: number;
    readonly sampleCount: number;
    readonly stops: string;
    readonly timingFunction: TimingFunction;
    /** The maximum of the timing function across the sampled horizon — the
     *  overshoot the Springs lab must contain within available travel. */
    readonly peak: number;
}

const SPRING_TOKEN_SAMPLE_COUNT = 48;

/**
 * The band every CSS spring easing runs to. The curve is sampled until the spring is
 * within a thousandth of its travel, so its last step into 1 is no larger than that:
 * the easing lands with no step anyone can see, whatever the row's amplitude.
 */
const EASING_SETTLE_BAND = 0.001;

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
 * the job is seen to take, which an exit clock is a ratio of.
 */
export function springBandSettleSeconds(parameters: SpringParameters): number {
    const { settleBand = DEFAULT_SETTLE_BAND, ...pair } = parameters;
    return Math.round((lastOutOfBand(pair, settleBand) * 1000) / 10) / 100;
}

/**
 * The easing's horizon, the `--spring-<name>-settle` clock its curve is replayed on: the
 * spring runs until it has settled within `EASING_SETTLE_BAND`. `springLinearStops`
 * places its last sample at N / (N + 1) of the horizon, so the horizon is stretched by
 * (N + 1) / N to put that sample inside the band, then rounded up to 10 ms.
 */
export function springSettleDurationSeconds(parameters: SpringParameters): number {
    const { settleBand: _band, ...pair } = parameters;
    const last = lastOutOfBand(pair, EASING_SETTLE_BAND);
    const horizon = (last * (SPRING_TOKEN_SAMPLE_COUNT + 1)) / SPRING_TOKEN_SAMPLE_COUNT;
    return Math.ceil(horizon * 100 - 1e-9) / 100;
}

/** The band a spring is seen to have arrived in: within a hundredth of its travel. */
const ARRIVAL_BAND = 0.01;

/**
 * The time the spring takes to come within `ARRIVAL_BAND` of its end and stay there,
 * rounded up to 10 ms: the `--spring-<name>-arrival-duration` clock, for work a page gates
 * on a motion's end. The curve's horizon (`springSettleDurationSeconds`) runs on to 0.1 %,
 * a tail of a few percent of the travel that nobody waits for.
 */
export function springArrivalSeconds(parameters: SpringParameters): number {
    const { settleBand: _band, ...pair } = parameters;
    return Math.ceil(lastOutOfBand(pair, ARRIVAL_BAND) * 100 - 1e-9) / 100;
}

/** Project one spring through the exact horizon and density used by CSS tokens. */
export function springProjection(parameters: SpringParameters): SpringProjection {
    const settleSeconds = springSettleDurationSeconds(parameters);
    const { settleBand: _band, ...pair } = parameters;
    const options = {
        ...pair,
        sampleCount: SPRING_TOKEN_SAMPLE_COUNT,
        maxDuration: settleSeconds,
    };
    const timingFunction = springTimingFunction(options).fn;
    let peak = timingFunction(0);
    for (let index = 1; index <= SPRING_TOKEN_SAMPLE_COUNT; index++) {
        peak = Math.max(peak, timingFunction(index / SPRING_TOKEN_SAMPLE_COUNT));
    }
    return {
        settleSeconds,
        sampleCount: SPRING_TOKEN_SAMPLE_COUNT,
        stops: springLinearStops(options),
        timingFunction,
        peak,
    };
}
