import { describe, expect, test } from "vitest";
import { compareKeys, normalizeKey } from "./music-keys";

describe("normalizeKey", () => {
  test("unifica tonalidades enarmónicas menores", () => {
    expect(normalizeKey("Gbm")).toBe("F#m");
    expect(normalizeKey("A#m")).toBe("Bbm");
    expect(normalizeKey("Dbm")).toBe("C#m");
    expect(normalizeKey("D#m")).toBe("Ebm");
    expect(normalizeKey("Abm")).toBe("G#m");
  });

  test("unifica tonalidades enarmónicas mayores", () => {
    expect(normalizeKey("A#")).toBe("Bb");
    expect(normalizeKey("Gb")).toBe("F#");
    expect(normalizeKey("C#")).toBe("Db");
  });

  test("deja igual las tonalidades naturales y las que no reconoce", () => {
    expect(normalizeKey("Em")).toBe("Em");
    expect(normalizeKey("D")).toBe("D");
    expect(normalizeKey(" am ")).toBe("Am");
    expect(normalizeKey("Explike-m")).toBe("Explike-m");
  });
});

describe("compareKeys", () => {
  test("ordena por altura y pone la mayor antes que la menor", () => {
    const sorted = ["F#m", "Em", "Cm", "C", "Bbm", "???"].sort(compareKeys);
    expect(sorted).toEqual(["C", "Cm", "Em", "F#m", "Bbm", "???"]);
  });
});
