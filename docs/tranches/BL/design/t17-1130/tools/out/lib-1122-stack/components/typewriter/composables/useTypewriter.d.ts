import type { TypewriterOptions } from "../types.js";
export declare function useTypewriter(options: TypewriterOptions): {
    displayText: import("vue").Ref<string, string>;
    isTyping: import("vue").Ref<boolean, boolean>;
    isFirstAnimation: import("vue").Ref<boolean, boolean>;
    isDeleting: import("vue").Ref<boolean, boolean>;
    currentWordIndex: import("vue").ComputedRef<number>;
    currentWord: import("vue").ComputedRef<{
        text: string;
        className?: string | undefined;
        isCode?: boolean | undefined;
    }>;
    reducedMotion: Readonly<import("vue").Ref<boolean, boolean>>;
    startTyping: () => Promise<void>;
    stopTyping: () => void;
    reset: () => void;
    updateText: (newText: string) => void;
    pause: () => void;
    resume: () => void;
    setCharPosition: (n: number) => void;
    forceWord: (idx: number, charPos: number) => void;
};
