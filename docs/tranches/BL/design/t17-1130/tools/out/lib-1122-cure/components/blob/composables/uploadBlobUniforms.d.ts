import type { BlobConfig } from "../types.js";
import type { BlobPointer } from "./useBlobPointer.js";
import type { BlobSatelliteSystem } from "./useBlobSatellites.js";
import type { UniformName } from "../constants.js";
import type { BlobFrameState } from "./blobSimulation.js";
/** The cached uniform-location set the GL setup builds once per context. */
export interface MetaballUniformLocations {
    U: Record<UniformName, WebGLUniformLocation | null>;
    satPosLocs: (WebGLUniformLocation | null)[];
    satRadLocs: (WebGLUniformLocation | null)[];
    satOpLocs: (WebGLUniformLocation | null)[];
    satColorLocs: (WebGLUniformLocation | null)[];
    satColorAmtLocs: (WebGLUniformLocation | null)[];
    trailPosLocs: (WebGLUniformLocation | null)[];
    trailRadLocs: (WebGLUniformLocation | null)[];
    paletteLocs: (WebGLUniformLocation | null)[];
}
/**
 * Write the resolved frame state into the metaball program's uniforms and issue
 * the draw call. Pure: it mutates GL state only (the bound program/VAO + the
 * uniform values) and never reads the renderer's closure. The body performs the
 * `drawFrame` uniform-upload writes.
 */
export declare function uploadBlobUniforms(gl: WebGL2RenderingContext, prog: WebGLProgram, vao: WebGLVertexArrayObject, locs: MetaballUniformLocations, canvas: HTMLCanvasElement, config: BlobConfig, pointer: BlobPointer, satellites: BlobSatelliteSystem, frame: BlobFrameState): void;
