import { auth } from "@clerk/nextjs/server";
import { gateway } from "@ai-sdk/gateway";
import { generateImage } from "ai";
import { validateMomentPrompt, type MomentPromptInput } from "../../../../lib/moment/prompt";
import { consumeMomentBudget, isAllowedImageModel } from "../../../../lib/moment/limits";
import { isOwnerAllowed } from "../../../../lib/moment/access";

export async function POST(request: Request) {
  const { userId } = await auth();
  const ownerId = userId;
  if (!ownerId || !isOwnerAllowed(ownerId)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Body JSON tidak valid." }, { status: 400 });
  }
  const validated = validateMomentPrompt(body as MomentPromptInput);
  if (!validated.ok) return Response.json({ error: validated.error }, { status: 422 });
  const input = body as MomentPromptInput;
  const budget = consumeMomentBudget(ownerId);
  if (!budget.ok) return Response.json({ error: "Batas generate sementara tercapai.", retryAfterSeconds: budget.retryAfterSeconds }, { status: 429, headers: { "Retry-After": String(budget.retryAfterSeconds) } });
  const model = process.env.AI_GATEWAY_MODEL?.trim();
  if (!model || !isAllowedImageModel(model)) return Response.json({ error: "AI_GATEWAY_MODEL belum di-allowlist sebagai model image-capable; request tidak dijalankan." }, { status: 503 });

  try {
    const imageModel = gateway.imageModel(model as Parameters<typeof gateway.imageModel>[0]);
    const result = await generateImage({ model: imageModel, prompt: validated.prompt, n: 1, aspectRatio: "16:9" });
    return Response.json({ status: "PROPOSED", checkpointId: input.checkpoint.id, prompt: validated.prompt, image: result.image.base64, mediaType: result.image.mediaType ?? "image/png" });
  } catch (error) {
    console.error("Moment image generation failed", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "Image generation gagal; tidak ada asset yang disimpan." }, { status: 502 });
  }
}
