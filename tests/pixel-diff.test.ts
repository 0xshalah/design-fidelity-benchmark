import { describe, it, expect } from "vitest";
import { pixelDiff } from "../scripts/evaluate/pixel-diff";
import type { ImageData } from "../scripts/lib/image";

function createSolidImage(
  width: number,
  height: number,
  r: number,
  g: number,
  b: number
): ImageData {
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = r;
    data[i * 4 + 1] = g;
    data[i * 4 + 2] = b;
    data[i * 4 + 3] = 255;
  }
  return { width, height, data };
}

describe("pixel-diff", () => {
  it("returns zero difference for two identical 16x16 white images", async () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 255, 255, 255);

    const result = await pixelDiff(a, b);

    expect(result.pixelDifference).toBe(0);
    expect(result.mse).toBe(0);
    expect(result.psnr).toBe(Infinity);
  });

  it("returns 100% pixel difference for white vs black 16x16 images", async () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 0, 0, 0);

    const result = await pixelDiff(a, b);

    expect(result.pixelDifference).toBe(100);
    expect(result.mse).toBeGreaterThan(0);
  });

  it("returns the correct width and height", async () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 0, 0, 0);

    const result = await pixelDiff(a, b);

    expect(result.width).toBe(16);
    expect(result.height).toBe(16);
  });

  it("returns a diffBuffer (Buffer)", async () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 0, 0, 0);

    const result = await pixelDiff(a, b);

    expect(Buffer.isBuffer(result.diffBuffer)).toBe(true);
    expect(result.diffBuffer.length).toBeGreaterThan(0);
  });
});
