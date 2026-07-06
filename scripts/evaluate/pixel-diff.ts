/**
 * scripts/evaluate/pixel-diff.ts
 *
 * Pixel-level difference computation between two screenshots.
 *
 * Given a reference image and a generated image, this module:
 *   1. Resizes both to the same dimensions (if they differ)
 *   2. Computes per-pixel RGB distance
 *   3. Generates a diff image (red = large difference, faint = minor)
 *   4. Returns summary metrics
 *
 * Exports:
 *   - pixelDiff(ref, gen): PixelDiffResult
 *   - PixelDiffResult interface
 */

import {
  ImageData,
  resizeNearest,
  setPixel,
  encodePNG,
} from "../lib/image";

export interface PixelDiffResult {
  /** Percentage of pixels that differ (RGB distance > threshold). 0–100. */
  pixelDifference: number;
  /** Mean squared error across all channels. 0 = identical. */
  mse: number;
  /** Peak signal-to-noise ratio (dB). Higher = more similar. Infinity = identical. */
  psnr: number;
  /** Width of the comparison canvas. */
  width: number;
  /** Height of the comparison canvas. */
  height: number;
  /** Diff image as ImageData (red where pixels differ). */
  diffImage: ImageData;
  /** Diff image encoded as PNG buffer (for saving to disk). */
  diffBuffer: Buffer;
}

// Pixels with RGB distance below this are considered "identical".
const DIFF_THRESHOLD = 10;

/**
 * Compute pixel-level differences between two images.
 * Images are resized to the smaller common dimensions before comparison.
 */
export async function pixelDiff(
  ref: ImageData,
  gen: ImageData
): Promise<PixelDiffResult> {
  // Normalize to the same dimensions
  const w = Math.min(ref.width, gen.width);
  const h = Math.min(ref.height, gen.height);
  const refN = ref.width === w && ref.height === h ? ref : resizeNearest(ref, w, h);
  const genN = gen.width === w && gen.height === h ? gen : resizeNearest(gen, w, h);

  const diffData = new Uint8Array(w * h * 4);
  let diffPixels = 0;
  let totalSquaredError = 0;
  const totalPixels = w * h;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const dr = Math.abs(refN.data[i] - genN.data[i]);
      const dg = Math.abs(refN.data[i + 1] - genN.data[i + 1]);
      const db = Math.abs(refN.data[i + 2] - genN.data[i + 2]);
      const dist = (dr + dg + db) / 3;

      totalSquaredError += dr * dr + dg * dg + db * db;

      if (dist > DIFF_THRESHOLD) {
        diffPixels++;
        // Red intensity proportional to difference
        const intensity = Math.min(255, dist * 4);
        setPixel(
          { width: w, height: h, data: diffData },
          x,
          y,
          { r: intensity, g: 0, b: 0, a: 255 }
        );
      } else {
        setPixel(
          { width: w, height: h, data: diffData },
          x,
          y,
          { r: 0, g: 0, b: 0, a: 255 }
        );
      }
    }
  }

  const mse = totalSquaredError / (totalPixels * 3);
  const psnr = mse === 0 ? Infinity : 10 * Math.log10((255 * 255) / mse);
  const pixelDifference = (diffPixels / totalPixels) * 100;

  const diffImage: ImageData = { width: w, height: h, data: diffData };
  const diffBuffer = await encodePNG(diffImage);

  return {
    pixelDifference: Math.round(pixelDifference * 100) / 100,
    mse: Math.round(mse * 100) / 100,
    psnr: psnr === Infinity ? Infinity : Math.round(psnr * 100) / 100,
    width: w,
    height: h,
    diffImage,
    diffBuffer,
  };
}
