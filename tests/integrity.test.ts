import { describe, it, expect } from "vitest";
import { mkdtemp, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import { computeHashes, verifyHashes, loadManifest } from "../scripts/lib/integrity";
import type { FileMap } from "../scripts/lib/integrity";

const HELLO_HASH = "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824";
const WORLD_HASH = "486ea46224d1bb4fb680f34f7c9ad96a8f24ec88be73ea8e5a6c65260e9cb8a7";

describe("integrity", () => {
  it("computeHashes reads all files in a dir and returns correct SHA256 hashes", async () => {
    const dir = await mkdtemp(join(tmpdir(), "test-"));
    await writeFile(join(dir, "a.txt"), "hello");
    await writeFile(join(dir, "b.txt"), "world");

    const hashes = await computeHashes(dir);

    expect(hashes["a.txt"]).toBe(HELLO_HASH);
    expect(hashes["b.txt"]).toBe(WORLD_HASH);
    expect(Object.keys(hashes)).toHaveLength(2);
  });

  it("verifyHashes with matching hashes returns valid=true", () => {
    const actual: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH };
    const expected: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(true);
    expect(result.mismatches).toEqual([]);
    expect(result.missing).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("verifyHashes with one mismatched hash returns valid=false and lists the file", () => {
    const actual: FileMap = { "a.txt": "deadbeef", "b.txt": WORLD_HASH };
    const expected: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.mismatches).toEqual(["a.txt"]);
    expect(result.missing).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("verifyHashes with a missing file returns valid=false and lists the file", () => {
    const actual: FileMap = { "b.txt": WORLD_HASH };
    const expected: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.missing).toEqual(["a.txt"]);
    expect(result.mismatches).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("verifyHashes with an extra file returns valid=false and lists the file", () => {
    const actual: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH, "c.txt": "extra" };
    const expected: FileMap = { "a.txt": HELLO_HASH, "b.txt": WORLD_HASH };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.extra).toEqual(["c.txt"]);
    expect(result.mismatches).toEqual([]);
    expect(result.missing).toEqual([]);
  });

  it("loadManifest reads a JSON file correctly", async () => {
    const dir = await mkdtemp(join(tmpdir(), "test-"));
    const manifestPath = join(dir, "manifest.json");
    const manifest = {
      version: 1,
      locked_at: "2024-01-01T00:00:00Z",
      files: { "a.txt": HELLO_HASH },
    };
    await writeFile(manifestPath, JSON.stringify(manifest));

    const loaded = await loadManifest(manifestPath);

    expect(loaded.version).toBe(1);
    expect(loaded.locked_at).toBe("2024-01-01T00:00:00Z");
    expect(loaded.files["a.txt"]).toBe(HELLO_HASH);
  });
});
