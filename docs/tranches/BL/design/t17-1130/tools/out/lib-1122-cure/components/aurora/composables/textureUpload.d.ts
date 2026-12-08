/**
 * The ONE shared texture-upload primitive.
 *
 * A photo entering a dual-engine (WebGL2 + WebGPU) shader family has ONE genuine
 * cross-engine hazard: the WebGL2 and WebGPU uploads differ on premultiply,
 * colour-space and flip-Y defaults (gpuweb #4356; Safari's
 * `copyExternalImageToTexture(ImageBitmap)` history). Left ad-hoc per site it bites
 * invisibly and per-backend. This module NORMALISES the decode + declares the SAME
 * flag set EXPLICITLY on both upload legs, so a texture reads identically on Chromium
 * and WebKit — the single seam every image-consuming viz routes through.
 *
 * `<Aurora source="image">` consumes this upload seam. Further image-backed
 * substrates can share it without adding another texture path.
 * `docs/consumer-evidence/texture-upload.md`.
 *
 * Internal and absent from the public `src/composables/glass/index.ts` barrel, like the
 * WebGL2 and WebGPU substrates: Aurora and dot-image compose it via a direct
 * relative import.
 *
 * The decode contract (BOTH legs share it):
 *   `createImageBitmap(blob, { premultiplyAlpha: "none", colorSpaceConversion: "none" })`
 * so the decoded bytes are raw sRGB-encoded, un-premultiplied — the shader owns the
 * sRGB→linear transfer + the premultiply-on-display, exactly like the procedural path.
 */
/**
 * An already-uploadable image source — a decoded bitmap or a live DOM raster that
 * both `gl.texImage2D` and `queue.copyExternalImageToTexture` accept directly.
 */
export type UploadableImageSource = ImageBitmap | HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageData;
/**
 * Anything a consumer may hand the axis: a URL string, `Blob` (needs a decode) OR an
 * already-uploadable source (passed straight through). `resolveImageSource` normalises
 * every form to an {@link UploadableImageSource} via the shared decode contract.
 */
export type ImageInputSource = UploadableImageSource | Blob | string;
/**
 * Normalise any {@link ImageInputSource} to an uploadable source. A URL string is
 * fetched → blob → decoded; a `Blob` is decoded; an already-uploadable source is
 * returned as-is. Deterministic + DOM-light (only the URL path touches `fetch`).
 */
export declare function resolveImageSource(src: ImageInputSource): Promise<UploadableImageSource>;
/**
 * A 1×1 mid-grey placeholder source — the texture a `source:"image"` program samples
 * BEFORE its real photo has decoded (so the sampler is always complete + the first frame
 * is a neutral wash, never black garbage). Routed through the SAME upload primitive so
 * texture creation has exactly ONE home (the anti-evasion floor). DOM-only (`ImageData`).
 */
export declare function placeholderImageSource(): ImageData;
/** WebGL2 upload options — the sampling register the texture is created with. */
export interface WebGL2TextureOptions {
    /** Min/mag filter. Default `LINEAR` (the smooth-bokeh dissolve register). */
    linearFilter?: boolean;
    /** Wrap mode. Default `CLAMP_TO_EDGE` (a cover-fit backdrop never tiles). */
    clampToEdge?: boolean;
}
/**
 * Upload an image into a fresh WebGL2 texture through the shared explicit flag set.
 * Returns the bound texture (the caller sets the sampler uniform to its unit + binds
 * it per draw). The premultiply/colour-space/flip-Y flags are declared explicitly,
 * then restored so the primitive leaves no global GL residue.
 */
export declare function uploadImageTextureWebGL2(gl: WebGL2RenderingContext, source: UploadableImageSource, opts?: WebGL2TextureOptions): WebGLTexture;
export interface WebGPUImageTexture {
    texture: GPUTexture;
    width: number;
    height: number;
}
/**
 * Upload an image into a fresh WebGPU texture through the shared explicit flag set.
 * The `copyExternalImageToTexture` destination declares `premultipliedAlpha: false`
 * EXPLICITLY (the WebGPU twin of the WebGL2 `UNPACK_PREMULTIPLY_ALPHA_WEBGL:false`) and
 * the source declares `flipY: false` — so the decoded bytes land in the texture
 * byte-identically to the WebGL2 leg (the cross-engine parity contract). Returns the
 * texture + its dims (the caller builds the sampler + the bind group entry).
 */
export declare function uploadImageTextureWebGPU(device: GPUDevice, source: UploadableImageSource): WebGPUImageTexture;
