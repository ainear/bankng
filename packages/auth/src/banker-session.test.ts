import { describe, expect, it } from "vitest";
import {
  createBankerSessionToken,
  parseBankerSessionToken,
  verifyBankerSessionToken,
} from "./banker-session";

describe("banker-session", () => {
  const secret = "test-secret-key-1234567890123456";
  const userId = "c1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d";
  const email = "banker.tpbank@bankng.vn";

  it("should create and verify valid banker session token", () => {
    const expiresAt = Date.now() + 1000 * 60 * 60;
    const token = createBankerSessionToken({
      userId,
      email,
      expiresAt,
      secret,
    });

    expect(typeof token).toBe("string");
    expect(token).toContain(".");

    const parsed = parseBankerSessionToken(token);
    expect(parsed.payload.userId).toBe(userId);
    expect(parsed.payload.email).toBe(email);
    expect(parsed.payload.expiresAt).toBe(expiresAt);

    const verified = verifyBankerSessionToken({
      token,
      now: Date.now(),
      secret,
    });

    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe(userId);
    expect(verified?.email).toBe(email);
  });

  it("should reject expired token", () => {
    const expiredAt = Date.now() - 1000;
    const token = createBankerSessionToken({
      userId,
      email,
      expiresAt: expiredAt,
      secret,
    });

    const verified = verifyBankerSessionToken({
      token,
      now: Date.now(),
      secret,
    });

    expect(verified).toBeNull();
  });

  it("should reject tampered token or wrong secret", () => {
    const token = createBankerSessionToken({
      userId,
      email,
      expiresAt: Date.now() + 1000 * 60,
      secret,
    });

    const verifiedWrongSecret = verifyBankerSessionToken({
      token,
      now: Date.now(),
      secret: "wrong-secret",
    });
    expect(verifiedWrongSecret).toBeNull();

    const tampered = token.slice(0, -4) + "abcd";
    const verifiedTampered = verifyBankerSessionToken({
      token: tampered,
      now: Date.now(),
      secret,
    });
    expect(verifiedTampered).toBeNull();
  });
});
