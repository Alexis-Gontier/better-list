import { describe, expect, it } from "vitest";

import { commandSearchQuerySchema } from "@/features/command/schemas/command-search.schema";

describe("commandSearchQuerySchema", () => {
  it("garde le type demandé", () => {
    expect(
      commandSearchQuerySchema.parse({ q: "berserk", type: "MANGA" }).type,
    ).toBe("MANGA");
  });

  it("laisse le type absent quand on cherche partout", () => {
    expect(commandSearchQuerySchema.parse({ q: "berserk" }).type).toBe(
      undefined,
    );
  });

  it("refuse un type inconnu", () => {
    expect(
      commandSearchQuerySchema.safeParse({ q: "berserk", type: "FOO" }).success,
    ).toBe(false);
  });
});
