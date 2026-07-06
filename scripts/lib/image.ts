/**
 * scripts/lib/image.ts
 *
 * PNG image loading and pixel-level access utilities.
 * Uses pngjs (pure JavaScript, no native compilation) for maximum portability in CI.
 *
 * Exports:
 *   - loadImage(path): Promise<ImageData>
 *   - getPixel(img, x, y): RGBA
 *   - toDataURL(path): Promise<string>  (base64 data URL for HTML embedding)
 *   - resizeNearest(img, w, h): ImageData  (nearest-neighbor downscale for SSIM)
 *
 * ImageData shape: { width, height, data: Uint8Array(R,G,B,A,R,G,B,A,...) }
 */

import { PNG } from "pngjs";
import { readFile } from "fs/promises";

export interface ImageData {
  width: number;
  height: number;
  data: Uint8Array; // length = width * height * 4 (RGBA)
}

export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

/**
 * Load a PNG file and return its pixel data.
 * Throws if the file is not a valid PNG.
 */
export async function loadImage(filePath: string): Promise<ImageData> {
  const buffer = await readFile(filePath);
  return new Promise<ImageData>((resolve, reject) => {
    new PNG().parse(buffer, (err: Error | null, png: PNG) => {
      if (err) {
        reject(new Error(`Failed to parse PNG ${filePath}: ${err.message}`));
        return;
      }
      resolve({
        width: png.width,
        height: png.height,
        data: new Uint8Array(png.data),
      });
    });
  });
}

/**
 * Get the RGBA value at (x, y) in an image.
 * Returns {0,0,0,0} if coordinates are out of bounds.
 */
export function getPixel(img: ImageData, x: number, y: number): RGBA {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) {
    return { r: 0, g: 0, b: 0, a: 0 };
  }
  const i = (y * img.width + x) * 4;
  return {
    r: img.data[i],
    g: img.data[i + 1],
    b: img.data[i + 2],
    a: img.data[i + 3],
  };
}

/**
 * Set the RGBA value at (x, y) in an image's data buffer.
 */
export function setPixel(
  img: ImageData,
  x: number,
  y: number,
  pixel: RGBA
): void {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) return;
  const i = (y * img.width + x) * 4;
  img.data[i] = pixel.r;
  img.data[i + 1] = pixel.g;
  img.data[i + 2] = pixel.b;
  img.data[i + 3] = pixel.a;
}

/**
 * Read a PNG file and return it as a base64 data URL for HTML embedding.
 */
export async function toDataURL(filePath: string): Promise<string> {
  const buffer = await readFile(filePath);
  return "data:image/png;base64," + buffer.toString("base64");
}

/**
 * Resize an image using nearest-neighbor interpolation.
 * Used to normalize both images to the same dimensions before SSIM.
 */
export function resizeNearest(
  img: ImageData,
  targetW: number,
  targetH: number
): ImageData {
  const out = new Uint8Array(targetW * targetH * 4);
  const xRatio = img.width / targetW;
  const yRatio = img.height / targetH;

  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < targetW; x++) {
      const sx = Math.min(Math.floor(x * xRatio), img.width - 1);
      const sy = Math.min(Math.floor(y * yRatio), img.height - 1);
      const si = (sy * img.width + sx) * 4;
      const di = (y * targetW + x) * 4;
      out[di] = img.data[si];
      out[di + 1] = img.data[si + 1];
      out[di + 2] = img.data[si + 2];
      out[di + 3] = img.data[si + 3];
    }
  }

  return { width: targetW, height: targetH, data: out };
}

/**
 * Create a PNG buffer from ImageData (for writing diff images).
 */
export function encodePNG(img: ImageData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const png = new PNG({
      width: img.width,
      height: img.height,
    });
    png.data = Buffer.from(img.data);
    const chunks: Buffer[] = [];
    const stream = png.pack();
    stream.on("data", (chunk: Buffer) => chunks.push(chunk));
    stream.on("end", () => resolve(Buffer.concat(chunks)));
    stream.on("error", (err: Error) => reject(err));
  });
}
