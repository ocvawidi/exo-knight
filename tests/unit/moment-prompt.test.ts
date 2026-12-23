import { describe, expect, it } from "vitest";
import { validateMomentPrompt } from "../../lib/moment/prompt";

describe("moment prompt guardrails", () => {
  it("builds a proposed-safe 16:9 prompt", () => {
    const result = validateMomentPrompt({ checkpoint: { id: "cp-1", session_id: "s-1", sequence: 1, label: "Dusk", canon_status: "PROPOSED", state: { current_scene: "A rain-soaked platform at dusk." } }, preset: "cinematic", sceneNotes: "Use cool rim light." });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.prompt).toContain("Do not invent player actions");
  });

  it.each(["The player chose to open the gate.", "Ocva said: go.", "Use unknown lore about the identity."]) ("rejects unsafe prompt: %s", sceneNotes => {
    expect(validateMomentPrompt({ checkpoint: { id: "cp-1", session_id: "s-1", sequence: 1, label: "Moment", canon_status: "PROPOSED", state: { current_scene: sceneNotes } }, preset: "cinematic" }).ok).toBe(false);
  });

  it("rejects oversized notes without mutation", () => {
    expect(validateMomentPrompt({ checkpoint: { id: "cp-1", session_id: "s-1", sequence: 1, label: "Moment", canon_status: "PROPOSED", state: {} }, preset: "cinematic", sceneNotes: "x".repeat(801) }).ok).toBe(false);
  });

  it("fails closed for malformed JSON shapes", () => {
    expect(validateMomentPrompt(null as never).ok).toBe(false);
    expect(validateMomentPrompt({ checkpoint: { id: 7 }, preset: "cinematic" } as never).ok).toBe(false);
  });
});
