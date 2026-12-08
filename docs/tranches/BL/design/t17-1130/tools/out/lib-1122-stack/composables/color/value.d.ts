import { type Alpha, type Color, type ColorIssue, type Result } from "@mkbabb/value.js/color";
import { type CssColor, type ParseIssue } from "@mkbabb/value.js/css";
type LocalColorIssue = Readonly<{
    code: "color_non_opaque";
    alpha: Alpha;
}>;
/** The single Glass-domain failure for its Value color boundary. */
export declare class GlassColorError extends Error {
    readonly operation: string;
    readonly details: ColorIssue | LocalColorIssue | readonly ParseIssue[];
    constructor(operation: string, details: ColorIssue | LocalColorIssue | readonly ParseIssue[]);
}
export declare function colorValue<T>(operation: string, result: Result<T, ColorIssue>): T;
export declare function opaqueCssColor(source: string, operation: string): CssColor;
export declare function oklchColor(stop: {
    L: number;
    C: number;
    h: number;
}): Color<"oklch">;
export declare function numericChannel(value: number | "none", operation: string): number;
export {};
