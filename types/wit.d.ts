// world wasi-gfx:wasi-gfx-shim/bindings
export type * as WasiGfxFrameBufferFrameBuffer020 from './interfaces/wasi-gfx-frame-buffer-frame-buffer.js'; // import wasi-gfx:frame-buffer/frame-buffer@0.2.0
export type * as WasiGfxSurfaceSurfaceFrameBuffer020 from './interfaces/wasi-gfx-surface-surface-frame-buffer.js'; // import wasi-gfx:surface/surface-frame-buffer@0.2.0
export type * as WasiGfxSurfaceSurfaceWebgpu020 from './interfaces/wasi-gfx-surface-surface-webgpu.js'; // import wasi-gfx:surface/surface-webgpu@0.2.0
export type * as WasiGfxSurfaceSurface020 from './interfaces/wasi-gfx-surface-surface.js'; // import wasi-gfx:surface/surface@0.2.0
export type * as WasiWebgpuWebgpu030Rc2 from './interfaces/wasi-webgpu-webgpu.js'; // import wasi:webgpu/webgpu@0.3.0-rc.2
/** Permanently stop this instance and dispose guest-owned host resources. */
export const _util: { stop(): void; whenIdle(): Promise<void>; };
