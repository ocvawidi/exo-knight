type WindowState = { startedAt: number; count: number };
const windows = new Map<string, WindowState>();

export function consumeMomentBudget(userId: string, now = Date.now()): { ok: true } | { ok: false; retryAfterSeconds: number } {
  const windowMs = Number(process.env.MOMENT_RATE_WINDOW_MS ?? 60_000);
  const maxRequests = Number(process.env.MOMENT_MAX_REQUESTS_PER_WINDOW ?? 3);
  if (!Number.isFinite(windowMs) || windowMs <= 0 || !Number.isInteger(maxRequests) || maxRequests < 1) return { ok: false, retryAfterSeconds: 60 };
  const current = windows.get(userId);
  if (!current || now - current.startedAt >= windowMs) {
    windows.set(userId, { startedAt: now, count: 1 });
    return { ok: true };
  }
  if (current.count >= maxRequests) return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - current.startedAt)) / 1000)) };
  current.count += 1;
  return { ok: true };
}

export function isAllowedImageModel(model: string): boolean {
  const allowed = (process.env.AI_GATEWAY_ALLOWED_IMAGE_MODELS ?? "").split(",").map(value => value.trim()).filter(Boolean);
  return allowed.length > 0 && allowed.includes(model);
}

export function resetMomentLimitsForTests() { windows.clear(); }
