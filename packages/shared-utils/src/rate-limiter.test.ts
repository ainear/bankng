import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, clearRateLimits } from "./rate-limiter";

describe("rate-limiter", () => {
  beforeEach(() => {
    clearRateLimits();
  });

  it("should allow requests under the limit", () => {
    const key = "ip-127.0.0.1";
    const res1 = checkRateLimit({ key, limit: 3, windowMs: 1000 });
    expect(res1.success).toBe(true);
    expect(res1.remaining).toBe(2);

    const res2 = checkRateLimit({ key, limit: 3, windowMs: 1000 });
    expect(res2.success).toBe(true);
    expect(res2.remaining).toBe(1);

    const res3 = checkRateLimit({ key, limit: 3, windowMs: 1000 });
    expect(res3.success).toBe(true);
    expect(res3.remaining).toBe(0);
  });

  it("should block requests exceeding the limit", () => {
    const key = "ip-192.168.1.1";
    for (let i = 0; i < 5; i++) {
      checkRateLimit({ key, limit: 5, windowMs: 1000 });
    }

    const blocked = checkRateLimit({ key, limit: 5, windowMs: 1000 });
    expect(blocked.success).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.resetMs).toBeGreaterThan(0);
  });

  it("should isolate different keys", () => {
    const keyA = "ip-user-a";
    const keyB = "ip-user-b";

    checkRateLimit({ key: keyA, limit: 1, windowMs: 1000 });
    const blockedA = checkRateLimit({ key: keyA, limit: 1, windowMs: 1000 });
    expect(blockedA.success).toBe(false);

    const allowedB = checkRateLimit({ key: keyB, limit: 1, windowMs: 1000 });
    expect(allowedB.success).toBe(true);
  });
});
