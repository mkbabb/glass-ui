export interface KeyPosition {
    row: number;
    col: number;
    finger: "pinky" | "ring" | "middle" | "index" | "thumb";
    hand: "left" | "right";
}
export declare const QWERTY_MAP: Record<string, KeyPosition>;
export declare const calculateKeyDelay: (prevChar: string, nextChar: string) => number;
export declare function getAdjacentKeys(char: string): string[];
/**
 * Pick a plausible typo character for the intended character.
 * Weighted: same-finger 2x, same-hand 1.5x, other 1x.
 * Preserves case. Falls back to home row for unmapped chars.
 */
export declare function pickTypoChar(intendedChar: string): string;
