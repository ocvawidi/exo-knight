import type { ExportBundleV1, ImportPreview } from "./types";
import { validateBundle } from "./validation";
export function previewBundle(value: unknown): ImportPreview { validateBundle(value); const b = value as ExportBundleV1; return { session_count: b.sessions.length, draft_count: b.drafts.length, checkpoint_count: b.checkpoints.length, metadata_count: b.metadata.length }; }
