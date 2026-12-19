import { describe, expect, test } from "vitest";
import { migrateCart } from "./cart.migrations";

const PLAN = {
  id: "basic",
  label: "Basic MP3",
  price: 29.99,
  features: ["MP3 320kbps"],
  deliverables: ["beat.mp3"],
};

describe("migrateCart", () => {
  test("v0 → v1: licenseId pasa a plan", () => {
    const v0 = {
      items: [
        { productId: "b1", name: "Sephora", licenseId: PLAN, price: 29.99 },
      ],
    };
    expect(migrateCart(v0, 0)).toEqual({
      items: [{ productId: "b1", name: "Sephora", cover: "", plan: PLAN }],
    });
  });

  test("descarta items v0 que no se pueden migrar", () => {
    const v0 = {
      items: [
        { productId: "b1", licenseId: "basic" },
        { name: "sin id", licenseId: PLAN },
      ],
    };
    expect(migrateCart(v0, 0)).toEqual({ items: [] });
  });

  test("datos corruptos → carrito vacío", () => {
    expect(migrateCart(null, 0)).toEqual({ items: [] });
    expect(migrateCart({ items: "x" }, 1)).toEqual({ items: [] });
  });
});
