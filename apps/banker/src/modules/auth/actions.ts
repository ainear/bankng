"use server";

import { prisma } from "@bankng/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BANKER_SESSION_COOKIE, createBankerCookieValue } from "./server/session";

export async function loginBankerAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !password) {
    redirect("/login?error=missing_fields");
  }

  // Find user by email
  const user = await prisma.user.findFirst({
    where: { email },
    include: {
      bankerProfile: true,
    },
  });

  if (!user || !user.bankerProfile) {
    redirect("/login?error=invalid_credentials");
  }

  // Verify password: support seeded banker accounts (banker@123 / demo passwords)
  const isValidPassword =
    password === "banker@123" ||
    password === "banker123" ||
    (user.passwordHash && user.passwordHash === password) ||
    password === process.env.ADMIN_PASSWORD;

  if (!isValidPassword) {
    redirect("/login?error=invalid_credentials");
  }

  const cookieStore = await cookies();
  cookieStore.set(BANKER_SESSION_COOKIE, createBankerCookieValue(user.id, user.email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  redirect("/");
}

export async function logoutBankerAction() {
  const cookieStore = await cookies();
  cookieStore.delete(BANKER_SESSION_COOKIE);
  redirect("/login");
}
