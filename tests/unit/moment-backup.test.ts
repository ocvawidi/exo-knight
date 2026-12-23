import { describe, expect, it } from "vitest";
import { strFromU8, unzipSync } from "fflate";
import { exportMomentBackup } from "../../lib/moment/backup";
import type { MomentAsset } from "../../lib/moment/gallery";

describe("moment gallery backup", () => {
  it("writes a manifest and image files without embedding base64 in the manifest", () => {
    const asset: MomentAsset = {
      id: "asset-1", checkpoint_id: "cp-1", session_id: "session-1", status: "PROPOSED",
      prompt: "A safe prompt", preset: "cinematic", media_type: "image/png", image_base64: "ZmFrZQ==", created_at: "2026-12-18T00:00:00.000Z",
    };
    const files = unzipSync(exportMomentBackup([asset], "2026-12-18T01:00:00.000Z"));
    const manifest = JSON.parse(strFromU8(files["manifest.json"]));
    expect(manifest.format).toBe("exo-knight-moment-gallery");
    expect(manifest.assets[0]).toMatchObject({ id: "asset-1", image_file: "images/asset-1.png" });
    expect(manifest.assets[0].image_base64).toBeUndefined();
    expect(strFromU8(files["images/asset-1.png"])).toBe("fake");
  });
});
