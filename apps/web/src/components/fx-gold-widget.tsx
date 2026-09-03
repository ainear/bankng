"use client";

import { useState, useEffect } from "react";
import {
  INITIAL_CURRENCY_RATES,
  INITIAL_GOLD_RATES,
  type CurrencyRateItem,
  type GoldRateItem,
} from "@/modules/public/market-rates";

export function FxGoldWidget() {
  const [activeTab, setActiveTab] = useState<"fx" | "gold">("fx");
  const [searchTerm, setSearchTerm] = useState("");
  const [currencies, setCurrencies] = useState<CurrencyRateItem[]>(INITIAL_CURRENCY_RATES);
  const [gold, setGold] = useState<GoldRateItem[]>(INITIAL_GOLD_RATES);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("09:00");

  useEffect(() => {
    setCurrentTimeStr(
      new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Ho_Chi_Minh",
      })
    );

    // Live refresh from market-rates API
    async function fetchLiveRates() {
      try {
        const res = await fetch("/api/market-rates");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.currencies) && data.currencies.length > 0) {
            setCurrencies(data.currencies);
          }
          if (Array.isArray(data.gold) && data.gold.length > 0) {
            setGold(data.gold);
          }
          if (data.updatedTime) {
            setCurrentTimeStr(data.updatedTime);
          }
        }
      } catch {
        // Fail-safe: Keep INITIAL_CURRENCY_RATES & INITIAL_GOLD_RATES
      }
    }

    fetchLiveRates();
    const interval = setInterval(fetchLiveRates, 5 * 60 * 1000); // Poll every 5 mins
    return () => clearInterval(interval);
  }, []);

  const filteredCurrencies = currencies.filter(
    (c) =>
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGold = gold.filter(
    (g) =>
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-500/20 bg-white/80 backdrop-blur-xl">
      {/* Header with Live Badge and Clock */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/15">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-300/40">
              Thị Trường Tài Chính Real-Time
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-black text-slate-900 tracking-tight">
            Tỷ Giá Ngoại Tệ &amp; Giá Vàng 2026
          </h2>
          <p className="mt-1 text-xs font-semibold text-slate-500">
            Dữ liệu tham chiếu từ Vietcombank, Big4 và Công ty Vàng Bạc Đá Quý SJC.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/60 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveTab("fx");
              setSearchTerm("");
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === "fx"
                ? "bg-white text-emerald-800 shadow-sm shadow-emerald-900/10 border border-emerald-500/20"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>💱</span>
            <span>Ngoại Tệ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("gold");
              setSearchTerm("");
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === "gold"
                ? "bg-white text-amber-800 shadow-sm shadow-amber-900/10 border border-amber-500/20"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>🪙</span>
            <span>Giá Vàng</span>
          </button>
        </div>
      </div>

      {/* Control bar: Search and time info */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 my-5">
        <div className="relative flex-1 max-w-xs">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={activeTab === "fx" ? "Tìm mã ngoại tệ (USD, EUR...)" : "Tìm thương hiệu vàng (SJC, DOJI...)"}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 placeholder-slate-400 shadow-2xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>
        <div className="text-[11px] font-bold text-slate-500 flex items-center gap-2">
          <span>🕒 Phiên cập nhật: {currentTimeStr}</span>
          <span>•</span>
          <span className="text-emerald-700 font-extrabold">Auto-refresh 5 phút</span>
        </div>
      </div>

      {/* Table Content with min-height to eliminate CLS during tab switching */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs min-h-[480px]">
        {activeTab === "fx" ? (
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-slate-500 font-extrabold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Ngoại tệ</th>
                <th className="py-3 px-4 text-right">Mua tiền mặt</th>
                <th className="py-3 px-4 text-right">Mua chuyển khoản</th>
                <th className="py-3 px-4 text-right">Bán ra</th>
                <th className="py-3 px-4 text-center">Biến động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
              {filteredCurrencies.map((c: CurrencyRateItem) => (
                <tr key={c.code} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{c.flag}</span>
                      <div>
                        <span className="font-black text-slate-900">{c.code}</span>
                        <span className="text-slate-400 text-[11px] ml-2 hidden sm:inline">
                          {c.name}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-700">
                    {c.buyCash.toLocaleString("vi-VN")} đ
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-700">
                    {c.buyTransfer.toLocaleString("vi-VN")} đ
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-black text-slate-900">
                    {c.sell.toLocaleString("vi-VN")} đ
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black ${
                        c.change >= 0
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          : "bg-rose-100 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {c.change >= 0 ? `+${c.change}%` : `${c.change}%`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-amber-50/50 text-slate-500 font-extrabold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Loại vàng &amp; Khu vực</th>
                <th className="py-3 px-4 text-right">Mua vào (Tr.đ/lượng)</th>
                <th className="py-3 px-4 text-right">Bán ra (Tr.đ/lượng)</th>
                <th className="py-3 px-4 text-right">Chênh lệch</th>
                <th className="py-3 px-4 text-center">Xu hướng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
              {filteredGold.map((g: GoldRateItem) => (
                <tr key={g.name} className="hover:bg-amber-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-6 rounded-lg bg-amber-100 text-amber-800 text-[10px] font-black flex items-center justify-center border border-amber-300/40">
                        {g.brand}
                      </span>
                      <span className="font-black text-slate-900">{g.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-amber-700">
                    {g.buyPrice.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-black text-slate-900">
                    {g.sellPrice.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-500 text-[11px]">
                    {g.spread.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black ${
                        g.change >= 0
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-rose-100 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {g.change >= 0 ? `▲ +${g.change}%` : `▼ ${g.change}%`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer hint */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] font-semibold text-slate-400 gap-2">
        <span>* Giá vàng quy đổi tính theo đơn vị: Triệu VNĐ / Lượng (Cây). Tỷ giá ngoại tệ tính theo VNĐ / 1 đơn vị tiền tệ.</span>
        <span className="text-emerald-700 font-bold hover:underline cursor-pointer">
          Xem lịch sử biến động 30 ngày →
        </span>
      </div>
    </div>
  );
}
