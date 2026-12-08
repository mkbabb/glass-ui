import { type ComputedRef } from "vue";
export type CopyFailureReason = "clipboard-api" | "no-api";
export type ClipboardStatus = "idle" | "pending" | "success" | "failure";
export interface UseClipboardOptions {
    /** Milliseconds before a successful copy resets to `idle` (default 1500). */
    resetMs?: number;
    /**
     * Optional watchdog: a write that has not settled within this many ms is
     * reported as a `clipboard-api` failure (some platforms leave `writeText`
     * pending forever). Default: no timeout.
     */
    timeoutMs?: number;
    /** Called when the current active copy attempt fails. */
    onCopyError?: (reason: CopyFailureReason) => void;
}
/** A failed copy always names its channel; a successful copy carries no reason. */
export type CopyResult = {
    ok: true;
} | {
    ok: false;
    reason: CopyFailureReason;
};
export interface UseClipboardReturn {
    /** The current active attempt's complete feedback state. */
    status: ComputedRef<ClipboardStatus>;
    /** Copy `text`, returning a named failure when the platform rejects it. */
    copy: (text: string) => Promise<CopyResult>;
    /** Invalidate pending or settled feedback because its payload is no longer current. */
    invalidate: () => void;
}
/**
 * Stateless one-shot clipboard write — the honest primitive shared by
 * `useClipboard` and by consumers that own their own feedback. Returns the
 * discriminated result (`{ ok }` / `{ ok, reason }`) rather than a lossy
 * boolean, for identical call ergonomics: `const { ok } = await writeClipboard(text)`.
 */
export declare function writeClipboard(text: string): Promise<CopyResult>;
/**
 * Reactive clipboard copy with scope-owned confirmation state.
 *
 * @example
 * const { status, copy } = useClipboard({ resetMs: 2000 });
 */
export declare function useClipboard(options?: UseClipboardOptions): UseClipboardReturn;
