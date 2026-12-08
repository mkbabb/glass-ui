import { type TimingFunction } from "@mkbabb/keyframes.js";
import type { SpringPresetRow } from "./springPresets.js";
type SpringParameters = Pick<SpringPresetRow, "response" | "dampingFraction"> & Partial<Pick<SpringPresetRow, "settleBand">>;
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
/**
 * The row's settle over its OWN band (LAW 0b), rounded to the nearest 10 ms: the time
 * the job is seen to take, which an exit clock is a ratio of.
 */
export declare function springBandSettleSeconds(parameters: SpringParameters): number;
/**
 * The easing's horizon, the `--spring-<name>-settle` clock its curve is replayed on: the
 * spring runs until it has settled within `EASING_SETTLE_BAND`. `springLinearStops`
 * places its last sample at N / (N + 1) of the horizon, so the horizon is stretched by
 * (N + 1) / N to put that sample inside the band, then rounded up to 10 ms.
 */
export declare function springSettleDurationSeconds(parameters: SpringParameters): number;
/**
 * The time the spring takes to come within `ARRIVAL_BAND` of its end and stay there,
 * rounded up to 10 ms: the `--spring-<name>-arrival-duration` clock, for work a page gates
 * on a motion's end. The curve's horizon (`springSettleDurationSeconds`) runs on to 0.1 %,
 * a tail of a few percent of the travel that nobody waits for.
 */
export declare function springArrivalSeconds(parameters: SpringParameters): number;
/** Project one spring through the exact horizon and density used by CSS tokens. */
export declare function springProjection(parameters: SpringParameters): SpringProjection;
export {};
