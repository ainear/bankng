"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

// Formatter tiền tệ VNĐ
function formatVND(value: number): string {
  if (value >= 1000000000) {
    const ty = value / 1000000000;
    return `${Number.isInteger(ty) ? ty : ty.toFixed(1)} tỷ VNĐ`;
  }
  if (value >= 1000000) {
    const tr = value / 1000000;
    return `${Number.isInteger(tr) ? tr : tr.toFixed(0)} triệu VNĐ`;
  }
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatVNDFull(value: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value).replace(/\s/g, "");
}

type ProductType = "vay-mua-nha" | "vay-mua-xe" | "vay-tin-chap" | "tiet-kiem";

const PRODUCT_CONFIG: Record<
  ProductType,
  {
    label: string;
    emoji: string;
    defaultAmount: number;
    minAmount: number;
    maxAmount: number;
    amountStep: number;
    defaultTerm: number;
    minTerm: number;
    maxTerm: number;
    termStep: number;
    termUnit: string;
    estRate: number; // Tỷ lệ tham chiếu %/năm
    amountPresets: number[];
    termPresets: number[];
  }
> = {
  "vay-mua-nha": {
    label: "Vay mua nhà",
    emoji: "🏠",
    defaultAmount: 1500000000, // 1.5 tỷ
    minAmount: 100000000,
    maxAmount: 20000000000, // 20 tỷ
    amountStep: 50000000,
    defaultTerm: 120, // 10 năm
    minTerm: 12,
    maxTerm: 300, // 25 năm
    termStep: 12,
    termUnit: "tháng",
    estRate: 6.8, // Ước tính 6.8%/năm
    amountPresets: [500000000, 1000000000, 2000000000, 5000000000],
    termPresets: [60, 120, 180, 240],
  },
  "vay-mua-xe": {
    label: "Vay mua xe",
    emoji: "🚗",
    defaultAmount: 500000000, // 500 triệu
    minAmount: 50000000,
    maxAmount: 5000000000, // 5 tỷ
    amountStep: 20000000,
    defaultTerm: 60, // 5 năm
    minTerm: 12,
    maxTerm: 96, // 8 năm
    termStep: 6,
    termUnit: "tháng",
    estRate: 7.5,
    amountPresets: [300000000, 500000000, 800000000, 1500000000],
    termPresets: [24, 36, 60, 84],
  },
  "vay-tin-chap": {
    label: "Vay tín chấp",
    emoji: "💳",
    defaultAmount: 100000000, // 100 triệu
    minAmount: 10000000,
    maxAmount: 500000000, // 500 triệu
    amountStep: 10000000,
    defaultTerm: 24, // 2 năm
    minTerm: 6,
    maxTerm: 60, // 5 năm
    termStep: 6,
    termUnit: "tháng",
    estRate: 11.5,
    amountPresets: [30000000, 50000000, 100000000, 200000000],
    termPresets: [12, 24, 36, 48],
  },
  "tiet-kiem": {
    label: "Gửi tiết kiệm",
    emoji: "💰",
    defaultAmount: 200000000, // 200 triệu
    minAmount: 10000000,
    maxAmount: 10000000000, // 10 tỷ
    amountStep: 10000000,
    defaultTerm: 12, // 12 tháng
    minTerm: 1,
    maxTerm: 36, // 36 tháng
    termStep: 1,
    termUnit: "tháng",
    estRate: 5.8, // Ước tính 5.8%/năm
    amountPresets: [50000000, 100000000, 500000000, 1000000000],
    termPresets: [3, 6, 12, 24],
  },
};

type CalculationResult =
  | {
      isSaving: true;
      monthlyInterest: number;
      totalInterest: number;
      totalPayout: number;
      estRate: number;
    }
  | {
      isSaving: false;
      principalPerMonth: number;
      firstMonthInterest: number;
      firstMonthTotal: number;
      totalInterest: number;
      totalPayout: number;
      avgMonthlyPayment: number;
      estRate: number;
    };

export function HeroSearchWidget() {
  const router = useRouter();
  const [type, setType] = useState<ProductType>("vay-mua-nha");
  const config = PRODUCT_CONFIG[type];

  const [amount, setAmount] = useState<number>(config.defaultAmount);
  const [term, setTerm] = useState<number>(config.defaultTerm);

  // Switch type handler
  const handleTypeChange = (newType: ProductType) => {
    setType(newType);
    const newConfig = PRODUCT_CONFIG[newType];
    setAmount(newConfig.defaultAmount);
    setTerm(newConfig.defaultTerm);
  };

  // Realtime Loan & Saving Calculation
  const calculation: CalculationResult = useMemo(() => {
    const rateMonthly = config.estRate / 100 / 12;

    if (type === "tiet-kiem") {
      // Gửi tiết kiệm: Lãi đơn cuối kỳ = Gốc * Lãi năm * (Số tháng / 12)
      const totalInterest = amount * (config.estRate / 100) * (term / 12);
      const monthlyInterest = totalInterest / term;
      const totalPayout = amount + totalInterest;

      return {
        isSaving: true,
        monthlyInterest,
        totalInterest,
        totalPayout,
        estRate: config.estRate,
      };
    } else {
      // Vay vốn: Tính theo dư nợ giảm dần (Gốc đều hàng tháng + Lãi tháng đầu cao nhất)
      const principalPerMonth = amount / term;
      const firstMonthInterest = amount * rateMonthly;
      const firstMonthTotal = principalPerMonth + firstMonthInterest;
      
      // Tổng tiền lãi toàn bộ thời gian vay theo dư nợ giảm dần:
      // Tổng lãi = (Tổng tiền vay * Lãi suất tháng * (Kỳ hạn + 1)) / 2
      const totalLoanInterest = (amount * rateMonthly * (term + 1)) / 2;
      const totalLoanPayment = amount + totalLoanInterest;
      const avgMonthlyPayment = totalLoanPayment / term;

      return {
        isSaving: false,
        principalPerMonth,
        firstMonthInterest,
        firstMonthTotal,
        totalInterest: totalLoanInterest,
        totalPayout: totalLoanPayment,
        avgMonthlyPayment,
        estRate: config.estRate,
      };
    }
  }, [type, amount, term, config.estRate]);

  const handleSearch = () => {
    router.push(`/compare/${type}?amount=${amount}&term=${term}`);
  };

  return (
    <div className="glass-panel-elevated relative mx-auto mt-8 max-w-4xl rounded-3xl p-6 md:p-8 shadow-2xl shadow-emerald-600/10 transition-all border border-emerald-500/25">
      {/* Decorative Top Accent Tag */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700 px-4 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-md shadow-emerald-500/20">
        ✨ Máy Tính & So Sánh Thông Minh
      </div>

      {/* Tabs Selector */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 pb-6 border-b border-emerald-500/15">
        {(Object.keys(PRODUCT_CONFIG) as ProductType[]).map((key) => {
          const item = PRODUCT_CONFIG[key];
          const isActive = type === key;
          return (
            <button
              key={key}
              onClick={() => handleTypeChange(key)}
              className={`group flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs md:text-sm font-extrabold transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/25 scale-[1.02]"
                  : "bg-white/70 text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-700 border border-slate-200/60"
              }`}
            >
              <span className="text-base transition-transform group-hover:scale-110">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Calculator Main Grid */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12 items-center">
        {/* Left Side: Interactive Sliders & Presets (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Amount Slider */}
          <div className="rounded-2xl bg-white/60 p-4 border border-emerald-500/10 shadow-xs backdrop-blur-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs md:text-sm font-bold text-slate-500 flex items-center gap-1.5">
                💵 Số tiền cần {type === "tiet-kiem" ? "gửi" : "vay"}
              </span>
              <span className="text-base md:text-lg font-black text-emerald-700 tracking-tight">
                {formatVNDFull(amount)}
              </span>
            </div>

            <div className="mt-3">
              <input
                type="range"
                min={config.minAmount}
                max={config.maxAmount}
                step={config.amountStep}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200/80 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
              />
            </div>

            {/* Quick Amount Presets */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {config.amountPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                    amount === preset
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-100/80 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {formatVND(preset)}
                </button>
              ))}
            </div>
          </div>

          {/* Term Slider */}
          <div className="rounded-2xl bg-white/60 p-4 border border-emerald-500/10 shadow-xs backdrop-blur-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs md:text-sm font-bold text-slate-500 flex items-center gap-1.5">
                ⏳ Thời gian {type === "tiet-kiem" ? "gửi" : "vay"}
              </span>
              <span className="text-base md:text-lg font-black text-emerald-700 tracking-tight">
                {term} tháng {term >= 12 && `(${Number.isInteger(term / 12) ? term / 12 : (term / 12).toFixed(1)} năm)`}
              </span>
            </div>

            <div className="mt-3">
              <input
                type="range"
                min={config.minTerm}
                max={config.maxTerm}
                step={config.termStep}
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full h-2 bg-slate-200/80 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
              />
            </div>

            {/* Quick Term Presets */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {config.termPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setTerm(preset)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                    term === preset
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-100/80 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {preset} tháng
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Real-time Live Calculation Card (5 cols) */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-6 text-white shadow-xl shadow-slate-950/20 border border-emerald-500/30">
            {/* Ambient Background Glow */}
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {calculation.isSaving ? "Ước tính sinh lời" : "Trả góp tạm tính"}
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-black text-emerald-300 border border-emerald-500/30">
                Lãi suất ~{calculation.estRate}%/năm
              </span>
            </div>

            {calculation.isSaving ? (
              /* Savings Result View */
              <div className="mt-4 space-y-3.5">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Tổng tiền lãi nhận được</span>
                  <div className="mt-0.5 text-2xl md:text-3xl font-black text-emerald-400 tracking-tight">
                    +{formatVNDFull(calculation.totalInterest)}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/60 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Lãi trung bình / tháng</span>
                    <span className="font-bold text-slate-200 mt-0.5 block">
                      +{formatVNDFull(calculation.monthlyInterest)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Tổng gốc + lãi nhận</span>
                    <span className="font-bold text-white mt-0.5 block">
                      {formatVNDFull(calculation.totalPayout)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* Loan Result View */
              <div className="mt-4 space-y-3.5">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Trả tháng đầu (Gốc + Lãi cao nhất)</span>
                  <div className="mt-0.5 text-2xl md:text-3xl font-black text-emerald-400 tracking-tight">
                    {formatVNDFull(calculation.firstMonthTotal!)}
                    <span className="text-xs font-normal text-slate-400 ml-1">/tháng</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/60 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Gốc cố định hàng tháng</span>
                    <span className="font-bold text-slate-200 mt-0.5 block">
                      {formatVNDFull(calculation.principalPerMonth!)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Tổng tiền lãi toàn kỳ</span>
                    <span className="font-bold text-emerald-300 mt-0.5 block">
                      {formatVNDFull(calculation.totalInterest)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Compare CTA Button */}
            <button
              onClick={handleSearch}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3.5 px-6 font-black text-sm text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              <span>Xem Top Ngân Hàng Lãi Suất Tốt Nhất</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

