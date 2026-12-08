import type { MetaballUniformLocations } from "./uploadBlobUniforms.js";
/** The compiled-program handles the renderer closes over + tears down. */
export interface MetaballProgram {
    prog: WebGLProgram;
    vs: WebGLShader;
    fs: WebGLShader;
    vao: WebGLVertexArrayObject;
    buf: WebGLBuffer;
    locs: MetaballUniformLocations;
}
/**
 * Compile the metaball shader, build the full-quad VAO, and resolve the uniform
 * location cache on a fresh context. Leaves `BLEND` enabled with the
 * premultiplied-alpha `(ONE, ONE_MINUS_SRC_ALPHA)` blend func (the source's
 * setup), `prog` in use, and the VAO bound — the caller's `resize`/`drawFrame`
 * re-bind as needed.
 */
export declare function buildMetaballProgram(gl: WebGL2RenderingContext): MetaballProgram;
