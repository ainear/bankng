import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BankerSidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "Bankng Banker Portal — Emerald Glassmorphism",
  description: "Portal quản lý hồ sơ, xác minh và leads dành cho nhân viên tư vấn ngân hàng.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)] antialiased">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <BankerSidebar />
          <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
