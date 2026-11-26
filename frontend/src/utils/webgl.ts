// ============================================================
// utils/webgl.ts — Safe WebGL capability detection
// ============================================================

/**
 * Checks whether WebGL2 or WebGL1 is available in the current browser
 * without leaving dangling WebGL contexts.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      return false;
    }

    const loseCtx = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
    if (loseCtx) {
      loseCtx.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}
