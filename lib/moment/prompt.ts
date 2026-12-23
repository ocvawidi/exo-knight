export const MOMENT_PRESETS = ["cinematic", "concept-art", "quiet-intimacy", "battlefield"] as const;
export type MomentPreset = (typeof MOMENT_PRESETS)[number];

const forbidden = /\b(?:i|we|you|ocva|the player|player)\s+(?:choose|chose|chooses|decide|decided|decides|open|opens|walk|walks|move|moves|attack|attacks|think|thought|thinks|feel|felt|feels|say|said|says|speak|spoke|speaks|consent|consented|agree|agreed|agrees|will)\b/i;
const unknownLore = /\b(?:unknown|unresolved)\s+(?:lore|canon|fact|relationship|power|identity)\b/i;

export type MomentPromptInput = {
  checkpoint: { id: string; session_id: string; sequence: number; label: string; canon_status: "PROVISIONAL" | "PROPOSED" | "UNKNOWN"; state: unknown };
  preset: MomentPreset;
  sceneNotes?: string;
};

export function validateMomentPrompt(input: MomentPromptInput): { ok: true; prompt: string } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Input prompt tidak valid." };
  if (!input.checkpoint || typeof input.checkpoint !== "object" || typeof input.checkpoint.id !== "string" || typeof input.checkpoint.session_id !== "string" || !Number.isInteger(input.checkpoint.sequence) || input.checkpoint.sequence < 1 || typeof input.checkpoint.label !== "string" || !["PROVISIONAL", "PROPOSED", "UNKNOWN"].includes(input.checkpoint.canon_status) || !input.checkpoint.state || typeof input.preset !== "string" || (input.sceneNotes !== undefined && typeof input.sceneNotes !== "string")) return { ok: false, error: "Tipe input prompt tidak valid." };
  if (!input.checkpoint.id.trim() || !input.checkpoint.session_id.trim()) return { ok: false, error: "Checkpoint wajib dipilih." };
  if (!MOMENT_PRESETS.includes(input.preset)) return { ok: false, error: "Preset gaya tidak valid." };
  const notes = input.sceneNotes?.trim() ?? "";
  const state = JSON.stringify(input.checkpoint.state);
  if (notes.length > 800) return { ok: false, error: "Catatan adegan maksimal 800 karakter." };
  const source = `${state}\n${notes}`;
  if (forbidden.test(source)) return { ok: false, error: "Prompt menyinggung tindakan, pikiran, dialog, atau consent pemain." };
  if (unknownLore.test(source)) return { ok: false, error: "Prompt tidak boleh menetapkan lore UNKNOWN/UNRESOLVED." };
  const prompt = [
    `Create one 16:9 roleplay moment illustration in the ${input.preset} style.`,
    "Depict only observable setting, characters, posture, clothing, lighting, and atmosphere supported by the supplied checkpoint.",
    "Do not invent player actions, thoughts, dialogue, consent, choices, or unresolved canon.",
    `Checkpoint snapshot (${input.checkpoint.id}, sequence ${input.checkpoint.sequence}, status ${input.checkpoint.canon_status}):\n${state}`,
    notes ? `Owner scene notes:\n${notes}` : "Owner scene notes: none.",
  ].join("\n\n");
  return { ok: true, prompt };
}
