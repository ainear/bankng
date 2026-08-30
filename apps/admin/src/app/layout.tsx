import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
