import { beforeEach, describe, expect, it } from "vitest";
import { consumeMomentBudget, isAllowedImageModel, resetMomentLimitsForTests } from "../../lib/moment/limits";

describe("moment generation limits", () => {
  beforeEach(() => { resetMomentLimitsForTests(); process.env.MOMENT_RATE_WINDOW_MS = "1000"; process.env.MOMENT_MAX_REQUESTS_PER_WINDOW = "2"; process.env.AI_GATEWAY_ALLOWED_IMAGE_MODELS = "provider/image-model"; });

  it("enforces a per-owner window", () => {
    expect(consumeMomentBudget("owner", 1000).ok).toBe(true);
    expect(consumeMomentBudget("owner", 1001).ok).toBe(true);
    const blocked = consumeMomentBudget("owner", 1002);
    expect(blocked.ok).toBe(false);
  });

  it("resets after the window and requires an explicit model allowlist", () => {
    expect(consumeMomentBudget("owner", 1000).ok).toBe(true);
    expect(consumeMomentBudget("owner", 2000).ok).toBe(true);
    expect(isAllowedImageModel("provider/image-model")).toBe(true);
    expect(isAllowedImageModel("provider/unknown")).toBe(false);
  });
});
