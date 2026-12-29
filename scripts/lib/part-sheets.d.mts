export const PART_SHEETS: Record<string, string[]>;
export const PART_NEEDS: Record<string, string[]>;
export function partFiles(part: string): string[];
export function partOf(id: string): string | null;
export function isPartFile(id: string): boolean;
