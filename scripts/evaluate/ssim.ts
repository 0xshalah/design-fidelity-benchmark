/**
 * scripts/evaluate/ssim.ts
 *
 * Structural Similarity Index (SSIM) computation between two images.
 *
 * SSIM measures structural similarity rather than pixel-level difference,
 * making it a better proxy for perceived visual fidelity. The value ranges
 * from -1 to 1, where 1 = identical structure.
 *
 * Algorithm: Wang et al. (2004) "Image Quality Assessment: From Error
 * Visibility to Structural Similarity"
 *
 * Implementation:
 *   - Convert RGBA to luminance (grayscale)
 *   - Use an 8×8 sliding window with Gaussian weighting
 *   - Compute local mean, variance, and covariance per window
 *   - Average SSIM across all windows
 *
 * Exports:
 *   - computeSSIM(ref, gen): number  (0–1, higher = more similar)
 */

import { ImageData, resizeNearest } from "../lib/image";

// SSIM constants (Wang et al. 2004)
const L = 255; // dynamic range for 8-bit images
const K1 = 0.01;
const K2 = 0.03;
const C1 = (K1 * L) ** 2;
const C2 = (K2 * L) ** 2;

const WINDOW_SIZE = 8; // 8×8 sliding window

// Gaussian weights for 8×8 window (sigma = 1.5)
const SIGMA = 1.5;
const gaussianWeights: number[] = computeGaussianWeights(SIGMA, WINDOW_SIZE);

function computeGaussianWeights(sigma: number, size: number): number[] {
  const weights: number[] = [];
  const half = (size - 1) / 2;
  let sum = 0;
  for (let i = 0; i < size; i++) {
    const x = i - half;
    const w = Math.exp(-(x * x) / (2 * sigma * sigma));
    weights.push(w);
    sum += w;
  }
  // Normalize
  for (let i = 0; i < size; i++) {
    weights[i] /= sum;
  }
  return weights;
}

/**
 * Convert RGBA image data to a grayscale (luminance) Float64Array.
 * Uses Rec. 709 luma coefficients: Y = 0.2126R + 0.7152G + 0.0722B
 */
function toGrayscale(img: ImageData): Float64Array {
  const gray = new Float64Array(img.width * img.height);
  for (let i = 0, j = 0; i < img.data.length; i += 4, j++) {
    gray[j] =
      0.2126 * img.data[i] +
      0.7152 * img.data[i + 1] +
      0.0722 * img.data[i + 2];
  }
  return gray;
}

/**
 * Compute SSIM between two images.
 * Returns a value from 0 to 1 (clamped; negative SSIM is rare and treated as 0).
 * Images are resized to the smaller common dimensions before comparison.
 */
export function computeSSIM(ref: ImageData, gen: ImageData): number {
  const w = Math.min(ref.width, gen.width);
  const h = Math.min(ref.height, gen.height);
  const refN = ref.width === w && ref.height === h ? ref : resizeNearest(ref, w, h);
  const genN = gen.width === w && gen.height === h ? gen : resizeNearest(gen, w, h);

  const grayA = toGrayscale(refN);
  const grayB = toGrayscale(genN);

  let totalSSIM = 0;
  let windowCount = 0;

  for (let wy = 0; wy + WINDOW_SIZE <= h; wy++) {
    for (let wx = 0; wx + WINDOW_SIZE <= w; wx++) {
      // Weighted local statistics
      let meanA = 0;
      let meanB = 0;
      let weightSum = 0;

      // First pass: compute weighted means
      for (let dy = 0; dy < WINDOW_SIZE; dy++) {
        const wy_weight = gaussianWeights[dy];
        for (let dx = 0; dx < WINDOW_SIZE; dx++) {
          const wx_weight = gaussianWeights[dx];
          const weight = wy_weight * wx_weight;
          const idx = (wy + dy) * w + (wx + dx);
          meanA += weight * grayA[idx];
          meanB += weight * grayB[idx];
          weightSum += weight;
        }
      }
      meanA /= weightSum;
      meanB /= weightSum;

      // Second pass: compute weighted variance and covariance
      let varA = 0;
      let varB = 0;
      let covAB = 0;
      for (let dy = 0; dy < WINDOW_SIZE; dy++) {
        const wy_weight = gaussianWeights[dy];
        for (let dx = 0; dx < WINDOW_SIZE; dx++) {
          const wx_weight = gaussianWeights[dx];
          const weight = wy_weight * wx_weight;
          const idx = (wy + dy) * w + (wx + dx);
          const da = grayA[idx] - meanA;
          const db = grayB[idx] - meanB;
          varA += weight * da * da;
          varB += weight * db * db;
          covAB += weight * da * db;
        }
      }
      varA /= weightSum;
      varB /= weightSum;
      covAB /= weightSum;

      // SSIM formula
      const numerator =
        (2 * meanA * meanB + C1) * (2 * covAB + C2);
      const denominator =
        (meanA * meanA + meanB * meanB + C1) * (varA + varB + C2);

      const ssim = numerator / denominator;
      totalSSIM += ssim;
      windowCount++;
    }
  }

  if (windowCount === 0) return 0;

  const meanSSIM = totalSSIM / windowCount;
  // Clamp to [0, 1]
  return Math.max(0, Math.min(1, Math.round(meanSSIM * 10000) / 10000));
}
