"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RateTable } from "@/modules/public/components/rate-table";
import { cleanLogoUrl } from "@/components/bank-logo-helper";

interface LoanProduct {
  id: string;
  bankName: string;
  bankLogoUrl: string | null;
  bankSlug: string;
  productName: string;
  categoryName: string;
  categorySlug: string;
  rateValue: number | null;
  termValue: number | null;
  minAmount: number | null;
  maxTermMonth: number | null;
}

interface Props {
  savingRows: any[];
  savingTerms: string[];
  loanProducts: LoanProduct[];
}

export function HomepageRatesTabs({ savingRows, savingTerms, loanProducts }: Props) {
  const [activeTab, setActiveTab] = useState<"saving" | "loan">("saving");
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const handleFeedback = () => {
    setFeedbackSuccess(true);
    setTimeout(() => setFeedbackSuccess(false), 3000);
  };

  return (
    <div className="w-full">
      {/* Tabs Selector & Stats Bar */}
      <div className="mb-6 flex flex-col gap-4 border-b border-emerald-500/15 pb-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2 justify-center md:justify-start">
          <button
            onClick={() => setActiveTab("saving")}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-black text-sm md:text-base transition-all duration-300 cursor-pointer ${
              activeTab === "saving"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20 scale-[1.02]"
                : "bg-white/80 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80"
            }`}
          >
            <span>💰 Lãi suất Tiết kiệm</span>
          </button>
          <button
            onClick={() => setActiveTab("loan")}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-black text-sm md:text-base transition-all duration-300 cursor-pointer ${
              activeTab === "loan"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20 scale-[1.02]"
                : "bg-white/80 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80"
            }`}
          >
            <span>🏦 Gói Vay Ưu Đãi</span>
          </button>
        </div>

        {/* View count, update date and feedback buttons */}
        <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-500 px-2 md:px-0">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1 bg-white/70 px-2.5 py-1 rounded-lg border border-slate-200/60 shadow-2xs">
              👁️ 24,912 lượt xem
            </span>
            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg border border-emerald-200/60 shadow-2xs font-bold">
              📅 Cập nhật: Hôm nay
            </span>
          </div>
          <button
            onClick={handleFeedback}
            className="flex items-center gap-1 rounded-xl bg-emerald-50 px-3.5 py-1.5 font-bold text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-all cursor-pointer active:scale-95 shadow-2xs"
          >
            💬 Góp ý
          </button>
        </div>
      </div>

      {/* Feedback Toast */}
      {feedbackSuccess && (
        <div className="fixed bottom-20 md:bottom-5 right-5 z-50 animate-fadeIn rounded-2xl bg-emerald-600 text-white px-5 py-3 shadow-xl flex items-center gap-2 font-bold text-sm">
          <span>✨</span> Cảm ơn bạn đã đóng góp ý kiến giúp Bankng hoàn thiện hơn!
        </div>
      )}

      {/* Saving Rates Tab Content */}
      {activeTab === "saving" && (
        <div className="animate-fadeIn">
          <RateTable rows={savingRows} terms={savingTerms} />
        </div>
      )}

      {/* Loan Products Tab Content */}
      {activeTab === "loan" && (
        <div className="animate-fadeIn">
          {loanProducts.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-[var(--bankng-border)] bg-white shadow-xs">
              <span className="text-4xl">🏦</span>
              <p className="mt-3 font-semibold text-slate-600">Dữ liệu các gói vay đang được cập nhật</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-emerald-500/20 bg-white/90 backdrop-blur-md shadow-lg shadow-emerald-500/5 custom-scrollbar">
              <table className="min-w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 via-emerald-50/20 to-slate-50 text-slate-900 border-b border-emerald-500/15">
                    <th className="sticky left-0 z-20 bg-slate-50/95 backdrop-blur-md px-3.5 py-3.5 font-black w-10 text-center border-r border-slate-100">
                      #
                    </th>
                    <th className="sticky left-10 z-20 bg-slate-50/95 backdrop-blur-md px-4 py-3.5 font-black min-w-[160px] border-r border-emerald-500/10 sticky-shadow">
                      Ngân hàng
                    </th>
                    <th className="px-4 py-3.5 font-black min-w-[200px]">Gói sản phẩm</th>
                    <th className="px-4 py-3.5 font-black">Loại gói</th>
                    <th className="px-4 py-3.5 font-black text-right">Lãi suất năm</th>
                    <th className="px-4 py-3.5 font-black text-right">Hạn mức vay min</th>
                    <th className="px-4 py-3.5 font-black text-right">Kỳ hạn tối đa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {loanProducts.map((p, idx) => {
                    const cleanLogo = cleanLogoUrl(p.bankLogoUrl);
                    return (
                      <tr key={p.id} className="group hover:bg-emerald-50/30 transition-colors duration-150">
                        <td className="sticky left-0 z-10 bg-white/95 group-hover:bg-emerald-50/50 backdrop-blur-md px-3.5 py-4 text-slate-400 font-bold text-center border-r border-slate-100">
                          {idx + 1}
                        </td>
                        <td className="sticky left-10 z-10 bg-white/95 group-hover:bg-emerald-50/50 backdrop-blur-md px-4 py-4 border-r border-emerald-500/10 sticky-shadow">
                          <Link
                            href={`/bank/${p.bankSlug}`}
                            className="flex items-center gap-2.5 font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors"
                          >
                            {cleanLogo ? (
                              <Image
                                src={cleanLogo}
                                alt={p.bankName}
                                width={28}
                                height={28}
                                className="h-7 w-7 rounded-lg object-contain border border-slate-100/80 bg-white p-0.5 shadow-2xs"
                              />
                            ) : (
                              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs shadow-2xs">
                                {p.bankName.slice(0, 3)}
                              </div>
                            )}
                            <span className="whitespace-nowrap font-bold">{p.bankName}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-4 font-black text-slate-900">
                          <Link href={`/product/${p.id}`} className="hover:text-emerald-700 transition-colors">
                            {p.productName}
                          </Link>
                        </td>
                        <td className="px-4 py-4">
                          <span className="rounded-full bg-emerald-50/80 px-3 py-1 text-xs font-extrabold text-emerald-800 border border-emerald-200/60">
                            {p.categoryName}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex flex-col items-end">
                            <span className="font-black text-emerald-700 text-base">
                              {p.rateValue?.toFixed(2)}%
                            </span>
                            {p.termValue && (
                              <span className="text-[10px] text-slate-400 font-bold">
                                Ưu đãi {p.termValue} tháng
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right font-bold text-slate-700">
                          {p.minAmount ? `${(p.minAmount / 1000000).toLocaleString("vi-VN")} triệu` : "Không giới hạn"}
                        </td>
                        <td className="px-4 py-4 text-right font-bold text-slate-700">
                          {p.maxTermMonth ? `${p.maxTermMonth} tháng` : "N/A"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

