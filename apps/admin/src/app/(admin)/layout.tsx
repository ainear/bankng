import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin-sidebar";
import { requireAdminSession } from "@/modules/auth/server/session";

export const metadata: Metadata = {
  title: "Bankng Admin — Emerald Glassmorphism",
  description: "Backoffice vận hành dữ liệu ngân hàng, lãi suất, leads và kiểm duyệt.",
};

export default async function AdminProtectedLayout({ children }: { children: ReactNode }) {
  await requireAdminSession();

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-[var(--bankng-background)]">
      <AdminSidebar />
      <main className="flex-1 min-w-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
