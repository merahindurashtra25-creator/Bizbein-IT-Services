const buckets = new Map();

export function checkRateLimit(request, { limit = 5, windowMs = 60_000 } = {}) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  const now = Date.now();
  const recent = (buckets.get(ip) || []).filter((ts) => now - ts < windowMs);

  if (recent.length >= limit) {
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  buckets.set(ip, recent);
  return { allowed: true, remaining: limit - recent.length };
}
