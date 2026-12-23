export const CHECKPOINT_SCHEMA_VERSION = 1 as const;
export type CanonStatus = "PROVISIONAL" | "PROPOSED" | "UNKNOWN";
export type SessionStatus = "ACTIVE" | "PAUSED" | "CLOSED";

export interface SessionStateEvent {
  summary: string;
  source?: string | null;
  canon_status?: "CANON" | "PROVISIONAL" | "PROPOSED" | "UNKNOWN";
}

export interface SessionStatePayload {
  session_id?: string | null;
  title?: string | null;
  session_status: "ACTIVE" | "PAUSED" | "CHECKPOINTED" | "CLOSED";
  current_scene?: string | null;
  in_world_time?: string | null;
  confirmed_events: SessionStateEvent[];
  active_characters?: string[];
  character_knowledge?: Array<{ character: string; known_facts: string[]; unknown_facts?: string[] }>;
  open_threads: string[];
  unresolved_questions: string[];
  continuity_warnings?: string[];
  proposed_lore?: string[];
  resume_from?: string | null;
}

export interface Provenance { source: "LOCAL"; imported_from: string | null; }
export interface SessionRecord {
  schema_version: 1; id: string; title: string; status: SessionStatus;
  created_at: string; updated_at: string; last_checkpoint_id: string | null;
  active_draft_id: string; checkpoint_count: number; provenance: Provenance;
}
export interface DraftRecord {
  schema_version: 1; id: string; session_id: string; revision: number;
  created_at: string; updated_at: string; state: SessionStatePayload; dirty: boolean;
}
export interface CheckpointRecord {
  schema_version: 1; id: string; session_id: string; sequence: number;
  created_at: string; updated_at: string; label: string; state: SessionStatePayload;
  parent_checkpoint_id: string | null; source_draft_revision: number; canon_status: CanonStatus;
}
export interface AppMetadata {
  id: "app"; schema_version: 1; database_version: number; updated_at: string; theme: "light" | "dark";
}
export interface ExportBundleV1 {
  format: "exo-knight-checkpoint-export"; format_version: 1; exported_at: string;
  app_schema_version: 1; sessions: SessionRecord[]; drafts: DraftRecord[];
  checkpoints: CheckpointRecord[]; metadata: AppMetadata[];
}
export interface ImportPreview { session_count: number; draft_count: number; checkpoint_count: number; metadata_count: number; }
