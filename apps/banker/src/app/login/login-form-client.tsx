"use client";

import { useState } from "react";
import { loginBankerAction } from "@/modules/auth/actions";

interface Props {
  hasError: boolean;
  missingFields?: boolean;
}

const DEMO_BANKERS = [
  {
    name: "Nguyễn Văn Hùng (TPBank)",
    email: "banker.tpbank@bankng.vn",
    bank: "TPBank",
  },
  {
    name: "Trần Thị Mai Phương (Vietcombank)",
    email: "banker.vietcombank@bankng.vn",
    bank: "Vietcombank",
  },
  {
    name: "Lê Hoàng Quân (Techcombank)",
    email: "banker.techcombank@bankng.vn",
    bank: "Techcombank",
  },
];

export function BankerLoginFormClient({ hasError, missingFields }: Props) {
  const [email, setEmail] = useState("banker.tpbank@bankng.vn");
  const [password, setPassword] = useState("banker@123");
  const [selectedBankerIndex, setSelectedBankerIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSelectBanker = (index: number) => {
    setSelectedBankerIndex(index);
    const selected = DEMO_BANKERS[index];
    if (selected) {
      setEmail(selected.email);
      setPassword("banker@123");
      setStatusMessage(`✓ Đã điền tài khoản: ${selected.name}`);
      setTimeout(() => setStatusMessage(""), 2500);
    }
  };

  return (
    <div className="w-full">
      {/* 1-Click Demo Credential Selector */}
      <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-50/70 p-4 backdrop-blur-xs">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-base">👔</span>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-950">
              Chọn Tài Khoản Banker Demo
            </span>
          </div>
          {statusMessage && (
            <span className="text-[11px] font-bold text-emerald-700 animate-pulse">
              {statusMessage}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2">
          {DEMO_BANKERS.map((b, idx) => (
            <button
              key={b.email}
              type="button"
              onClick={() => handleSelectBanker(idx)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-all cursor-pointer border ${
                selectedBankerIndex === idx
                  ? "border-emerald-600 bg-white font-bold text-emerald-900 shadow-xs ring-1 ring-emerald-500/30"
                  : "border-emerald-200/60 bg-white/60 text-slate-700 hover:bg-white hover:border-emerald-400"
              }`}
            >
              <div>
                <div className="font-bold">{b.name}</div>
                <div className="text-[10px] text-slate-500 font-mono">{b.email}</div>
              </div>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                {b.bank}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-2.5 text-[11px] text-slate-500 font-mono text-center">
          Mật khẩu demo: <strong className="text-emerald-800 font-sans">banker@123</strong>
        </div>
      </div>

      {hasError && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-bold text-rose-700">
          <span>⚠️</span> Email hoặc mật khẩu không chính xác hoặc hồ sơ chưa được kích hoạt.
        </div>
      )}

      {missingFields && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-bold text-amber-800">
          <span>⚠️</span> Vui lòng nhập đầy đủ Email và Mật khẩu.
        </div>
      )}

      <form action={loginBankerAction} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Banker
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
            placeholder="banker@bankng.vn"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Mật khẩu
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
          <span>Đăng nhập Cổng Banker</span>
          <span>→</span>
        </button>
      </form>
    </div>
  );
}
