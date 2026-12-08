import type { KeyPosition } from "./utils/keyboard.js";
export type { KeyPosition };
/** A single word entry for word-rotation mode. */
export interface TypewriterWord {
    /** The text to type. */
    text: string;
    /** Optional CSS class applied to the word span. */
    className?: string;
    /** Whether to render with a monospace/code style. */
    isCode?: boolean;
}
export type TypoState = "normal" | "typo_injected" | "typing_past" | "noticed" | "correcting" | "resuming";
export interface TypoContext {
    state: TypoState;
    /** Number of chars typed past the typo position */
    charsPastTypo: number;
    /** Total chars to delete when correcting (typo char + chars past) */
    charsToDelete: number;
    /** Number of sequential typos in this burst */
    sequentialTypoCount: number;
}
export type TypoAction = {
    type: "type_correct";
    char: string;
} | {
    type: "type_wrong";
    char: string;
    intended: string;
} | {
    type: "type_past_correct";
    char: string;
} | {
    type: "notice";
    pauseMs: number;
} | {
    type: "backspace";
    count: number;
    frantic: boolean;
} | {
    type: "resume";
    pauseMs: number;
};
export interface CancellationToken {
    readonly cancelled: boolean;
    cancel(): void;
    onCancel(fn: () => void): void;
    offCancel(fn: () => void): void;
}
export interface TypewriterOptions {
    /** Single text to type. Mutually exclusive with `words`. */
    text?: string;
    /**
     * Array of words to cycle through (word-rotation mode).
     * When provided, the typewriter types each word, pauses, backspaces,
     * then types the next word in a loop.
     * Mutually exclusive with `text`.
     */
    words?: TypewriterWord[];
    /** N-gram chunk size for typing. Fixed number or {min, max} range. */
    ngramSize?: number | {
        min: number;
        max: number;
    };
    /** Base typing speed in ms per keystroke. */
    baseSpeed?: number;
    /** Speed variance factor (0-1). */
    variance?: number;
    /** Probability of introducing a typo per character (0-1). */
    errorRate?: number;
    /** Speed multiplier for the first animation pass (lower = faster). */
    firstAnimationSpeedFactor?: number;
    /** Maximum chars typed past a typo before noticing. */
    maxCharsBeforeNotice?: number;
    /** Probability of continuing to type after a typo (0-1). */
    continueAfterTypoProbability?: number;
    /** Decay factor for sequential typo probability (0-1). */
    sequentialTypoDecay?: number;
    /** Speed multiplier for correction typing (lower = faster). */
    correctionSpeedMultiplier?: number;
    /** Base delay for correction backspace in ms. */
    correctionBaseDelay?: number;
    /** Base delay for normal backspace in ms. */
    backspaceBaseDelay?: number;
    /** Acceleration factor for consecutive backspaces. */
    backspaceAcceleration?: number;
    /** Pause before starting backspace animation in ms. */
    preBackspacePause?: number;
    /** Pause after backspace animation before retyping in ms. */
    postBackspacePause?: number;
    /** Whether to show the cursor. */
    cursorVisible?: boolean;
    /** Whether the cursor blinks when idle. */
    cursorBlink?: boolean;
    /** Cursor character. */
    cursorChar?: string;
    /** Pause after fully typing a word before deleting (ms). Only for word-rotation mode. */
    pauseAfterType?: number;
    /** Pause after deleting a word before typing the next (ms). Only for word-rotation mode. */
    pauseAfterDelete?: number;
    /** Typing speed for deletion in word-rotation mode (ms). Falls back to backspaceBaseDelay. */
    deletingSpeed?: number;
    /** Respect prefers-reduced-motion media query. */
    respectReducedMotion?: boolean;
    /** Loop the single-text typing animation. */
    loop?: boolean;
    /** Callback when typing completes. */
    onComplete?: () => void;
    /** Callback when a word rotation completes (word-rotation mode). Receives the word index. */
    onWordComplete?: (index: number) => void;
}
export declare const DEFAULTS: {
    readonly ngramSize: {
        min: number;
        max: number;
    };
    readonly baseSpeed: 150;
    readonly variance: 0.4;
    readonly errorRate: 0.015;
    readonly firstAnimationSpeedFactor: 0.6;
    readonly maxCharsBeforeNotice: 4;
    readonly continueAfterTypoProbability: 0.6;
    readonly sequentialTypoDecay: 0.3;
    readonly correctionSpeedMultiplier: 0.5;
    readonly correctionBaseDelay: 40;
    readonly backspaceBaseDelay: 30;
    readonly backspaceAcceleration: 0.08;
    readonly preBackspacePause: 200;
    readonly postBackspacePause: 150;
    readonly cursorVisible: true;
    readonly cursorBlink: true;
    readonly cursorChar: "|";
    readonly pauseAfterType: 3000;
    readonly pauseAfterDelete: 800;
    readonly deletingSpeed: 70;
    readonly respectReducedMotion: true;
    readonly loop: false;
};
