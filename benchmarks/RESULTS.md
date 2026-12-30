# Image Processing Benchmark Results

**Environment:** Bun v1.3.2 (macOS)
**Date:** 2026-01-27

## applySecureBlur

This function implements a box blur with mask support. It is currently CPU-bound and runs on the main thread.

| Image Size       | Radius | Avg Time (ms) | Notes                                         |
| :--------------- | :----- | :------------ | :-------------------------------------------- |
| Medium (400x300) | 10px   | 22.98ms       | Acceptable for real-time preview (under 33ms) |
| Medium (400x300) | 25px   | 119.50ms      | Noticeable lag in UI                          |
| Large (800x600)  | 10px   | 89.21ms       | Noticeable lag in UI                          |
| Large (800x600)  | 25px   | 467.60ms      | Severe UI jank (almost 0.5s)                  |

### Analysis

The results confirm that `applySecureBlur` performance scales quadratically with the radius ($O(R^2)$ per pixel). For common edit sizes (800x600) and substantial blur radii, the algorithm blocks the main thread for nearly 500ms.

### Recommendations

1. **Web Workers**: Move the blur calculation to a Web Worker to keep the UI responsive.
2. **Algorithm Optimization**: Implement a faster blur algorithm (e.g., StackBlur or Gaussian approximation using three box blur passes) which can be $O(1)$ relative to radius.
3. **Canvas API**: For simple non-masked blurs, use `ctx.filter = 'blur(Npx)'` which is GPU-accelerated.
