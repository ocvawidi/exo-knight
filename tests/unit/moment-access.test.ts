import { describe, expect, it } from "vitest";
import { isOwnerAllowed } from "../../lib/moment/access";

describe("moment owner access", () => {
  it("requires a configured exact owner id", () => {
    expect(isOwnerAllowed(null, "owner-1")).toBe(false);
    expect(isOwnerAllowed("owner-2", "owner-1, owner-3")).toBe(false);
    expect(isOwnerAllowed("owner-3", "owner-1, owner-3")).toBe(true);
  });
});
