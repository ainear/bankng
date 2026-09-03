import { createBankerSessionToken, verifyBankerSessionToken } from "@bankng/auth";
import { prisma } from "@bankng/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const BANKER_SESSION_COOKIE = "bankng_banker_session";

const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getAuthSecret() {
  return process.env.AUTH_SECRET || "bankng-super-secret-banker-auth-key-2026";
}

export function createBankerCookieValue(userId: string, email: string) {
  return createBankerSessionToken({
    userId,
    email,
    expiresAt: Date.now() + SESSION_DURATION_MS,
    secret: getAuthSecret(),
  });
}

export function verifyBankerCookieValue(token: string | undefined) {
  if (!token) {
    return null;
  }

  return verifyBankerSessionToken({
    token,
    now: Date.now(),
    secret: getAuthSecret(),
  });
}

export async function getBankerSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(BANKER_SESSION_COOKIE)?.value;
    const payload = verifyBankerCookieValue(token);

    if (!payload) {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      include: {
        profile: true,
        bankerProfile: {
          include: {
            bank: {
              select: {
                id: true,
                name: true,
                shortName: true,
                slug: true,
                logoUrl: true,
              },
            },
          },
        },
      },
    });

    if (!user || !user.bankerProfile) {
      return null;
    }

    return {
      user,
      banker: user.bankerProfile,
    };
  } catch (error) {
    console.error("Error retrieving banker session:", error);
    return null;
  }
}

export async function requireBankerSession() {
  const session = await getBankerSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}
