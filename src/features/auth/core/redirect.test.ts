import { describe, expect, test } from "vitest";
import { buildCallbackUrl, safeNextPath } from "./redirect";

describe("safeNextPath", () => {
  test("acepta rutas internas", () => {
    expect(safeNextPath("/checkout")).toBe("/checkout");
    expect(safeNextPath("/beats/123?x=1")).toBe("/beats/123?x=1");
  });

  test("rechaza destinos externos o raros", () => {
    expect(safeNextPath("https://evil.com")).toBe("/");
    expect(safeNextPath("//evil.com")).toBe("/");
    expect(safeNextPath("/\\evil.com")).toBe("/");
    expect(safeNextPath("/\t/evil.com")).toBe("/");
    expect(safeNextPath("checkout")).toBe("/");
    expect(safeNextPath(null)).toBe("/");
    expect(safeNextPath(undefined, "/login")).toBe("/login");
  });
});

describe("buildCallbackUrl", () => {
  test("incluye el destino saneado", () => {
    expect(buildCallbackUrl("https://ibratt.com", "/checkout")).toBe(
      "https://ibratt.com/auth/callback?next=%2Fcheckout",
    );
    expect(buildCallbackUrl("http://localhost:3000", "//evil.com")).toBe(
      "http://localhost:3000/auth/callback?next=%2F",
    );
  });
});
