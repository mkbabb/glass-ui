import type { Size } from "../_shared/axes.js";
export declare const STATUS_DOT_STATES: readonly ["active", "idle", "online", "success", "warning", "error", "unknown"];
export type StatusDotState = (typeof STATUS_DOT_STATES)[number];
export type StatusDotSize = Extract<Size, "sm" | "md" | "lg">;
