"use client";

import { useState } from "react";
import { loginAdminAction } from "@/modules/auth/actions";

interface Props {
  hasError: boolean;
}

export function AdminLoginFormClient({ hasError }: Props) {
  const [email, setEmail] = useState("admin@bankng.local");
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const fillDemoCredentials = () => {
    setEmail("admin@bankng.local");
    setPassword("1km1PaAtPIc/8jd5AlzjWt08");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full">
      {/* 1-Click Demo Credential Helper Box */}
      <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-50/70 p-4 backdrop-blur-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">🔑</span>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-900">
              Tài Khoản Admin Demo
            </span>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all cursor-pointer"
          >
            {copied ? "✓ Đã điền mẫu!" : "✨ Điền nhanh 1-Chạm"}
          </button>
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-1 text-xs text-slate-600 font-mono bg-white/80 p-2.5 rounded-xl border border-emerald-500/15">
          <div><strong className="text-slate-700 font-sans">Email:</strong> admin@bankng.local</div>
          <div><strong className="text-slate-700 font-sans">Mật khẩu:</strong> 1km1PaAtPIc/8jd5AlzjWt08</div>
        </div>
      </div>

      {hasError && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-bold text-red-700">
          <span>⚠️</span> Sai email hoặc mật khẩu quản trị viên. Vui lòng kiểm tra lại.
        </div>
      )}

      <form action={loginAdminAction} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Admin Email
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
            placeholder="admin@bankng.local"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Mật khẩu Quản trị
          </label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
            placeholder="••••••••••••"
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 py-3.5 px-6 text-sm font-black text-white shadow-lg shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-800 active:scale-[0.98] transition-all cursor-pointer mt-2"
        >
          <span>Đăng nhập Admin Backoffice</span>
          <span>→</span>
        </button>
      </form>
    </div>
  );
}
