export type CheckpointErrorCode = "STALE_REVISION" | "IMMUTABLE_CHECKPOINT" | "IMPORT_ID_COLLISION" | "UNSUPPORTED_DATABASE_VERSION" | "INVALID_IMPORT" | "NOT_FOUND" | "INVALID_INPUT";
export class CheckpointError extends Error {
  constructor(public readonly code: CheckpointErrorCode, message: string, public readonly details?: unknown) { super(message); this.name = "CheckpointError"; }
}
