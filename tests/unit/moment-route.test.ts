import { beforeEach, describe, expect, it, vi } from "vitest";

const authMock = vi.hoisted(() => vi.fn());
const generateImageMock = vi.hoisted(() => vi.fn());
const imageModelMock = vi.hoisted(() => vi.fn(() => ({ id: "mock-image-model" })));

vi.mock("@clerk/nextjs/server", () => ({ auth: authMock }));
vi.mock("@ai-sdk/gateway", () => ({ gateway: { imageModel: imageModelMock } }));
vi.mock("ai", () => ({ generateImage: generateImageMock }));

import { POST } from "../../app/api/images/generate/route";
import { resetMomentLimitsForTests } from "../../lib/moment/limits";

const checkpoint = { id: "cp-1", session_id: "s-1", sequence: 1, label: "Dusk", canon_status: "PROPOSED" as const, state: { current_scene: "A rain-soaked platform at dusk." } };

function request(body: unknown) {
  return new Request("http://localhost/api/images/generate", { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } });
}

describe("moment image route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetMomentLimitsForTests();
    process.env.CLERK_OWNER_USER_IDS = "owner-1";
    process.env.AI_GATEWAY_MODEL = "provider/image-model";
    process.env.AI_GATEWAY_ALLOWED_IMAGE_MODELS = "provider/image-model";
    authMock.mockResolvedValue({ userId: "owner-1" });
    generateImageMock.mockResolvedValue({ image: { base64: "ZmFrZQ==", mediaType: "image/png" } });
  });

  it("rejects unauthenticated requests before generation", async () => {
    authMock.mockResolvedValue({ userId: null });
    const response = await POST(request({ checkpoint, preset: "cinematic" }));
    expect(response.status).toBe(401);
    expect(generateImageMock).not.toHaveBeenCalled();
  });

  it("fails closed on unsafe prompt input", async () => {
    const response = await POST(request({ checkpoint: { ...checkpoint, state: { current_scene: "The player chose to open the gate." } }, preset: "cinematic" }));
    expect(response.status).toBe(422);
    expect(generateImageMock).not.toHaveBeenCalled();
  });

  it("generates exactly one proposed 16:9 image through the allowlisted model", async () => {
    const response = await POST(request({ checkpoint, preset: "cinematic", sceneNotes: "Cool rim light." }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ status: "PROPOSED", checkpointId: "cp-1", image: "ZmFrZQ==", mediaType: "image/png" });
    expect(imageModelMock).toHaveBeenCalledWith("provider/image-model");
    expect(generateImageMock).toHaveBeenCalledWith(expect.objectContaining({ n: 1, aspectRatio: "16:9", model: { id: "mock-image-model" } }));
  });

  it("does not call the provider when the model is not allowlisted", async () => {
    process.env.AI_GATEWAY_ALLOWED_IMAGE_MODELS = "other/image-model";
    const response = await POST(request({ checkpoint, preset: "cinematic" }));
    expect(response.status).toBe(503);
    expect(generateImageMock).not.toHaveBeenCalled();
  });

  it("enforces the per-user request window", async () => {
    process.env.MOMENT_MAX_REQUESTS_PER_WINDOW = "1";
    expect((await POST(request({ checkpoint, preset: "cinematic" }))).status).toBe(200);
    const limited = await POST(request({ checkpoint, preset: "cinematic" }));
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBeTruthy();
    expect(generateImageMock).toHaveBeenCalledTimes(1);
  });
});
