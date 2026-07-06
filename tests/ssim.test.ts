import { describe, it, expect } from "vitest";
import { computeSSIM } from "../scripts/evaluate/ssim";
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

describe("ssim", () => {
  it("returns a value close to 1.0 for two identical 16x16 white images", () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 255, 255, 255);

    expect(computeSSIM(a, b)).toBeGreaterThan(0.99);
  });

  it("returns a value below 0.5 for two different 16x16 images (white vs black)", () => {
    const a = createSolidImage(16, 16, 255, 255, 255);
    const b = createSolidImage(16, 16, 0, 0, 0);

    expect(computeSSIM(a, b)).toBeLessThan(0.5);
  });

  it("returns a value above 0.8 for two similar 16x16 images (both gray, slightly different)", () => {
    const a = createSolidImage(16, 16, 128, 128, 128);
    const b = createSolidImage(16, 16, 130, 130, 130);

    expect(computeSSIM(a, b)).toBeGreaterThan(0.8);
  });
});
