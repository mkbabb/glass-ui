import type { BlobConfig } from "../types.js";
/** One bounded surface decision shared by both renderer backends. */
export declare function resolveBlobSurface(config: BlobConfig): {
    morphT: number;
    dressed: boolean;
};
