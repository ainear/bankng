import crypto from "node:crypto";

export type CreateBankerSessionTokenInput = {
  userId: string;
  email: string;
  expiresAt: number;
  secret: string;
};

export type VerifyBankerSessionTokenInput = {
  token: string;
  now: number;
  secret: string;
};

export type BankerSessionPayload = {
  userId: string;
  email: string;
  expiresAt: number;
};

export function parseBankerSessionToken(token: string) {
  const [payloadBase64, signature] = token.split(".");
  if (!payloadBase64 || !signature) {
    throw new Error("Invalid token format");
  }
  const payload = JSON.parse(Buffer.from(payloadBase64, "base64url").toString("utf8")) as BankerSessionPayload;

  return {
    payload,
    payloadBase64,
    signature
  };
}

export function createBankerSessionToken(input: CreateBankerSessionTokenInput) {
  const payloadBase64 = Buffer.from(
    JSON.stringify({
      userId: input.userId,
      email: input.email,
      expiresAt: input.expiresAt
    }),
  ).toString("base64url");
  const signature = crypto
    .createHmac("sha256", input.secret)
    .update(payloadBase64)
    .digest("base64url");

  return `${payloadBase64}.${signature}`;
}

export function verifyBankerSessionToken(input: VerifyBankerSessionTokenInput): BankerSessionPayload | null {
  try {
    const { payload, payloadBase64, signature } = parseBankerSessionToken(input.token);
    const expectedSignature = crypto
      .createHmac("sha256", input.secret)
      .update(payloadBase64)
      .digest("base64url");

    if (signature !== expectedSignature) {
      return null;
    }

    if (payload.expiresAt <= input.now) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
