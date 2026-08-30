"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileNavBar() {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Trang chủ",
      href: "/",
      icon: (active: boolean) => (
        <span className={`text-lg transition-transform ${active ? "scale-115" : ""}`}>🏠</span>
      ),
    },
    {
      label: "Lãi suất",
      href: "/compare",
      icon: (active: boolean) => (
        <span className={`text-lg transition-transform ${active ? "scale-115" : ""}`}>📊</span>
      ),
    },
    {
      label: "Công cụ",
      href: "/cong-cu-tinh",
      icon: (active: boolean) => (
        <span className={`text-lg transition-transform ${active ? "scale-115" : ""}`}>🧮</span>
      ),
    },
    {
      label: "Bankers",
      href: "/danh-sach-bankers",
      icon: (active: boolean) => (
        <span className={`text-lg transition-transform ${active ? "scale-115" : ""}`}>👔</span>
      ),
    },
    {
      label: "Tư vấn",
      href: "/#consultation-form",
      icon: (active: boolean) => (
        <span className={`text-lg transition-transform ${active ? "scale-115" : ""}`}>✉️</span>
      ),
    },
  ];

  return (
    <div className="fixed bottom-3 inset-x-3 z-50 md:hidden animate-fadeIn">
      <nav className="glass-floating-bar mx-auto flex max-w-md items-center justify-around rounded-2xl p-1.5 shadow-2xl shadow-emerald-950/20">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : item.href.startsWith("/#")
              ? false
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`relative flex flex-col items-center justify-center flex-1 py-1.5 px-1 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-emerald-700 font-black bg-emerald-50/80 shadow-2xs"
                  : "text-slate-500 font-bold hover:text-slate-800"
              }`}
            >
              {item.icon(isActive)}
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
              {isActive && (
                <span className="absolute -bottom-0.5 h-1 w-4 rounded-full bg-emerald-600 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
