"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdminAction } from "@/modules/auth/actions";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/banks", label: "Ngân hàng", icon: "🏦" },
  { href: "/branches", label: "Chi nhánh", icon: "📍" },
  { href: "/categories", label: "Danh mục", icon: "📑" },
  { href: "/products", label: "Sản phẩm", icon: "💳" },
  { href: "/rates", label: "Lãi suất", icon: "📈" },
  { href: "/leads", label: "Leads CRM", icon: "📬" },
  { href: "/banker-registrations", label: "Duyệt Banker KYC", icon: "🛡️" },
  { href: "/articles", label: "Bài viết & SEO", icon: "📰" },
  { href: "/audit-logs", label: "Audit Logs", icon: "📜" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="flex h-16 items-center justify-between border-b border-emerald-500/15 bg-white/90 px-4 backdrop-blur-md lg:hidden sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 font-black text-white text-sm shadow-sm">
            B
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900">Bankng Admin</div>
            <div className="text-[10px] text-slate-500">Backoffice 2026</div>
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 active:scale-95"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Desktop / Mobile Drawer Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-emerald-500/15 bg-white/95 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        {/* Header Branding */}
        <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 font-black text-white text-base shadow-md shadow-emerald-700/20">
            B
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-base font-black tracking-tight text-slate-900">
              <span>Bankng</span>
              <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-500/20">
                ADMIN
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">Backoffice Portal 2026</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Hệ thống Quản trị
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-300/50 shadow-xs font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="border-t border-slate-100 p-4 space-y-2">
          <a
            href="https://bankng-prod.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span>🌐</span>
              <span>Trang Public Web</span>
            </div>
            <span>↗</span>
          </a>

          <form action={logoutAdminAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-red-600 hover:bg-red-50 hover:border-red-200 transition-all cursor-pointer"
            >
              <span>🚪</span>
              <span>Đăng xuất Admin</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}
    </>
  );
}
