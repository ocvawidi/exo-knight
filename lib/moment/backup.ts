import { strToU8, zipSync } from "fflate";
import type { MomentAsset } from "./gallery";

export type MomentBackupManifest = {
  format: "exo-knight-moment-gallery";
  version: 1;
  exported_at: string;
  assets: Array<Omit<MomentAsset, "image_base64"> & { image_file: string }>;
};

function decodeBase64(value: string): Uint8Array {
  const binary = globalThis.atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function extensionFor(mediaType: string): string {
  const extension = mediaType.split("/")[1]?.replace(/[^a-z0-9]/gi, "").toLowerCase();
  return extension || "bin";
}

export function exportMomentBackup(assets: MomentAsset[], exportedAt = new Date().toISOString()): Uint8Array {
  const manifest: MomentBackupManifest = {
    format: "exo-knight-moment-gallery",
    version: 1,
    exported_at: exportedAt,
    assets: assets.map((asset) => ({
      id: asset.id,
      checkpoint_id: asset.checkpoint_id,
      session_id: asset.session_id,
      status: asset.status,
      prompt: asset.prompt,
      preset: asset.preset,
      media_type: asset.media_type,
      created_at: asset.created_at,
      image_file: `images/${asset.id}.${extensionFor(asset.media_type)}`,
    })),
  };
  const files: Record<string, Uint8Array> = {
    "manifest.json": strToU8(JSON.stringify(manifest, null, 2)),
  };
  for (const asset of assets) files[`images/${asset.id}.${extensionFor(asset.media_type)}`] = decodeBase64(asset.image_base64);
  return zipSync(files, { level: 0 });
}
