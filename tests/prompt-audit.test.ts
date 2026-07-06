import { describe, it, expect } from "vitest";
import { verifyHashes } from "../scripts/lib/integrity";

const HASH_A = "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824";
const HASH_B = "486ea46224d1bb4fb680f34f7c9ad96a8f24ec88be73ea8e5a6c65260e9cb8a7";

describe("prompt-audit (verifyHashes)", () => {
  it("returns valid=true for identical maps", () => {
    const map = { "a.txt": HASH_A, "b.txt": HASH_B };

    const result = verifyHashes(map, map);

    expect(result.valid).toBe(true);
    expect(result.mismatches).toEqual([]);
    expect(result.missing).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("returns valid=false with the filename in mismatches when one hash differs", () => {
    const actual = { "a.txt": "deadbeef", "b.txt": HASH_B };
    const expected = { "a.txt": HASH_A, "b.txt": HASH_B };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.mismatches).toEqual(["a.txt"]);
  });

  it("returns valid=true for two empty maps", () => {
    const result = verifyHashes({}, {});

    expect(result.valid).toBe(true);
    expect(result.mismatches).toEqual([]);
    expect(result.missing).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("returns valid=false with missing filename when expected has files not in actual", () => {
    const actual = { "b.txt": HASH_B };
    const expected = { "a.txt": HASH_A, "b.txt": HASH_B };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.missing).toEqual(["a.txt"]);
  });

  it("returns valid=false with extra filename when actual has files not in expected", () => {
    const actual = { "a.txt": HASH_A, "b.txt": HASH_B, "c.txt": "extra" };
    const expected = { "a.txt": HASH_A, "b.txt": HASH_B };

    const result = verifyHashes(actual, expected);

    expect(result.valid).toBe(false);
    expect(result.extra).toEqual(["c.txt"]);
  });
});
