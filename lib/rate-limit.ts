import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  reset: number;
};

class MemoryRateLimit {
  private store = new Map<string, { count: number; resetAt: number }>();

  limit(key: string, limit: number, windowMs: number): RateLimitResult {
    const now = Date.now();
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      this.store.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: limit - 1, reset: now + windowMs };
    }

    if (entry.count >= limit) {
      return { allowed: false, remaining: 0, reset: entry.resetAt };
    }

    entry.count += 1;
    return {
      allowed: true,
      remaining: limit - entry.count,
      reset: entry.resetAt
    };
  }
}

const memoryLimiter = new MemoryRateLimit();

const upstashLimiter =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN
        }),
        limiter: Ratelimit.fixedWindow(5, "1 h")
      })
    : null;

export async function rateLimit(
  key: string,
  limit = 5,
  windowMs = 60 * 60 * 1000
): Promise<RateLimitResult> {
  if (upstashLimiter) {
    const result = await upstashLimiter.limit(key);
    return {
      allowed: result.success,
      remaining: result.remaining,
      reset: result.reset * 1000
    };
  }

  // Default in-memory limiter for development or single-instance deployments.
  return memoryLimiter.limit(key, limit, windowMs);
}
