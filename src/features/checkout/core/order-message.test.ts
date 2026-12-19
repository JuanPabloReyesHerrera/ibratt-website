import { describe, expect, test } from "vitest";
import { buildOrderMessage } from "./order-message";

describe("buildOrderMessage", () => {
  test("incluye cada beat con su licencia, el total y la cuenta", () => {
    const message = buildOrderMessage(
      [
        {
          productId: "b1",
          name: "Sephora",
          cover: "",
          plan: { id: "basic", label: "Basic MP3", price: 29.99, features: [] },
        },
        {
          productId: "b2",
          name: "Milan",
          cover: "",
          plan: {
            id: "premium",
            label: "Premium WAV",
            price: 60,
            features: [],
          },
        },
      ],
      "fan@example.com",
    );

    expect(message).toContain('• "Sephora" — Basic MP3 ($29.99)');
    expect(message).toContain('• "Milan" — Premium WAV ($60)');
    expect(message).toContain("Total: $89.99");
    expect(message).toContain("Mi cuenta: fan@example.com");
  });
});
