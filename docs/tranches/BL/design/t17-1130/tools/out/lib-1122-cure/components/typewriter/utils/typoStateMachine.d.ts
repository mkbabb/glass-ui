import type { TypoContext, TypoAction } from "../types.js";
export interface TypoConfig {
    maxCharsBeforeNotice: number;
    continueAfterTypoProbability: number;
    sequentialTypoDecay: number;
    noticePauseMin: number;
    noticePauseMax: number;
    resumePauseMin: number;
    resumePauseMax: number;
}
export declare const DEFAULT_TYPO_CONFIG: TypoConfig;
export declare function createTypoContext(): TypoContext;
/**
 * Pure FSM transition.
 *
 * States: normal -> typo_injected -> typing_past -> noticed -> correcting -> resuming -> normal
 *
 * The caller provides the intended character(s) at the current position.
 * Returns the action to perform and the new context.
 */
export declare function nextTypoAction(ctx: TypoContext, intendedChar: string, config: TypoConfig, errorRate: number): {
    action: TypoAction;
    ctx: TypoContext;
};
