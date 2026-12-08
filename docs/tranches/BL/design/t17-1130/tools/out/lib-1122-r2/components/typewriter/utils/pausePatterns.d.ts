export interface PausePatterns {
    sentenceEnd: {
        min: number;
        max: number;
    };
    commaBreak: {
        min: number;
        max: number;
    };
    wordBoundary: {
        min: number;
        max: number;
    };
    thinkingPause: {
        min: number;
        max: number;
    };
    colonPause: {
        min: number;
        max: number;
    };
    dashPause: {
        min: number;
        max: number;
    };
}
export declare const PAUSE_PATTERNS: PausePatterns;
export declare const getPauseDelay: (char: string, nextChar: string, patterns: PausePatterns) => number;
