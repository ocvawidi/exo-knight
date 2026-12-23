import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { listMomentAssets, saveMomentAsset } from "../../lib/moment/gallery";

describe("local moment gallery", () => {
  beforeEach(async () => { await new Promise<void>((resolve, reject) => { const req = indexedDB.deleteDatabase("exo-knight-moments"); req.onsuccess = () => resolve(); req.onerror = () => reject(req.error); }); });

  it("persists proposed assets across repository instances", async () => {
    await saveMomentAsset({ id: "asset-1", checkpoint_id: "cp-1", session_id: "s-1", status: "PROPOSED", prompt: "safe", preset: "cinematic", media_type: "image/png", image_base64: "ZmFrZQ==", created_at: "2026-12-14T00:00:00.000Z" });
    expect((await listMomentAssets()).map(asset => asset.id)).toEqual(["asset-1"]);
  });
});
