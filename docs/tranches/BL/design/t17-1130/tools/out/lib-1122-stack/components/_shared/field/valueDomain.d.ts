export interface ResolvedValueMark {
    value: number;
    position: number;
}
export declare function resolveValueFraction(value: number | null | undefined, min: number, max: number): number;
export declare function resolveValueMarks(marks: readonly number[] | undefined, min: number, max: number): ResolvedValueMark[];
