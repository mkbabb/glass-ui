import type { TypewriterWord } from "./types.js";
interface Props {
    /** Single text to type. Use this OR `words`, not both. */
    text?: string;
    /** Array of words to cycle through in rotation mode. Use this OR `text`, not both. */
    words?: TypewriterWord[];
    /** Base typing speed in ms per keystroke. */
    baseSpeed?: number;
    cursorVisible?: boolean;
    cursorBlink?: boolean;
    loop?: boolean;
    /** Pause after typing a word before deleting (ms). Word-rotation mode only. */
    pauseAfterType?: number;
    /** Pause after deleting a word before typing the next (ms). Word-rotation mode only. */
    pauseAfterDelete?: number;
    /**
     * Typing character. `true` (default) types like a person — variable cadence,
     * n-gram bursts, and the occasional self-corrected typo (the humanized default
     * the engine ships). `false` types mechanically at a steady `baseSpeed` with no
     * variance and no typos. The one intent-level knob that replaces the retired
     * per-parameter simulation surface (variance/errorRate/ngramSize/typo-FSM &c.);
     * reduced-motion respect is always-on (it settles to the final phrase in one paint).
     */
    humanize?: boolean;
}
declare const __VLS_export: import("vue").DefineComponent<Props, {
    startTyping: () => Promise<void>;
    stopTyping: () => void;
    reset: () => void;
    isTyping: import("vue").Ref<boolean, boolean>;
    isDeleting: import("vue").Ref<boolean, boolean>;
    currentWord: import("vue").ComputedRef<{
        text: string;
        className?: string | undefined;
        isCode?: boolean | undefined;
    }>;
    currentWordIndex: import("vue").ComputedRef<number>;
    pause: () => void;
    resume: () => void;
    setCharPosition: (n: number) => void;
    forceWord: (idx: number, charPos: number) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    start: () => any;
    complete: () => any;
    wordComplete: (index: number) => any;
}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{
    onStart?: (() => any) | undefined;
    onComplete?: (() => any) | undefined;
    onWordComplete?: ((index: number) => any) | undefined;
}>, {
    text: string;
    loop: boolean;
    words: TypewriterWord[];
    baseSpeed: number;
    cursorVisible: boolean;
    cursorBlink: boolean;
    pauseAfterType: number;
    pauseAfterDelete: number;
    humanize: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
