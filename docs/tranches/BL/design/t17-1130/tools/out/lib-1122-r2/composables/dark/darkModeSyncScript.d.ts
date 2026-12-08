/** The localStorage key vueuse `useColorMode`/`useDark` defaults to, and the key
 * `useGlobalDark` reads when it is given no `storageKey`. */
export declare const DARK_MODE_STORAGE_KEY = "vueuse-color-scheme";
export interface DarkModeSyncScriptOptions {
    /**
     * Override the localStorage key the emitted script reads. Defaults to
     * `vueuse-color-scheme`, the key `useGlobalDark` uses by default. Pass the
     * same key to `useGlobalDark({ storageKey })`.
     */
    storageKey?: string;
    /**
     * What an ABSENT or `"auto"` stored mode resolves to. `"os"` (the default)
     * follows `prefers-color-scheme`, which is right for an app. `false`/`true`
     * resolve DETERMINISTICALLY, which is right for a document that must not flip
     * with the projector's OS theme — a briefing, a print target, a capture.
     *
     * The scalar forms answer BOTH cases at once. The object form answers them
     * SEPARATELY, which is the only way to say "a first visit is a deliberate
     * light document, but a reader who chose `auto` gets their platform":
     *
     * ```ts
     * darkModeSyncScript({ defaultDark: { absent: false, auto: "os" } });
     * ```
     *
     * No scalar reproduces that pair — `false` makes `auto` mean light and `"os"`
     * makes a first visit follow the OS — which is why a consumer with the split
     * policy hand-rolls the whole `<head>` block instead of calling this.
     *
     * [2026-09-22 · register-wave N-3 — an UNREADABLE store (a throwing
     * `localStorage` accessor or `getItem`) counts as ABSENT: the scalar forms
     * fall to their one arm, the object form to `absent`.]
     */
    defaultDark?: boolean | "os" | {
        absent: boolean | "os";
        auto: boolean | "os";
    };
    /**
     * Honour `?light` / `?dark` in the query string, above storage and above the
     * default. This is the capture-forcing seam: a screenshot pipeline asks for a
     * mode in the URL rather than driving a toggle and hoping.
     */
    queryOverride?: boolean;
    /**
     * Write the RESOLVED mode back to storage, so an absent or `"auto"` value
     * becomes a concrete `"dark"`/`"light"` at first paint and the runtime
     * composable and the stamp cannot disagree about what `auto` meant.
     *
     * The write is emitted AFTER the stamp, so a storage that throws on write
     * (quota, privacy mode, a sandboxed origin) costs the write-back and nothing
     * else — the page is already themed when it fails.
     */
    normalize?: boolean;
}
/**
 * Return the inline `<head>` script STRING that resolves dark/light at parse
 * time and stamps `<html>` before first paint. Inject it as the FIRST blocking
 * script in `<head>` (or into an SSR head):
 *
 * ```html
 * <script>${darkModeSyncScript()}</script>
 * ```
 *
 * The function has no DOM side-effect itself — it only builds a string.
 */
export declare function darkModeSyncScript(options?: DarkModeSyncScriptOptions): string;
