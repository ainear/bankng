"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { BankerProfile } from "@/modules/public/data-bankers";

interface Props {
  bankers: BankerProfile[];
}

export function VipBankerShowcase({ bankers }: Props) {
  const [selectedCity, setSelectedCity] = useState<string>("ALL");

  const filteredBankers = selectedCity === "ALL" 
    ? bankers 
    : bankers.filter(b => (b.provinceCode === selectedCity || (b.cityName && b.cityName.includes(selectedCity))));

  return (
    <section className="relative mx-auto max-w-6xl px-4 md:px-6 py-14">
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 text-emerald-900 px-3.5 py-1 text-xs font-black uppercase tracking-wider border border-emerald-300/40 mb-2">
            <span>🛡️</span>
            <span>Chuyên Viên Tín Dụng VIP 2026</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900">
            Kết Nối <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Banker Tiêu Biểu</span> Trực Tiếp
          </h2>
          <p className="mt-1.5 text-sm md:text-base text-slate-600 max-w-2xl font-medium">
            Được xác thực danh tính KYC minh bạch bởi Bankng. Hỗ trợ thẩm định hồ sơ vay mua nhà, vay kinh doanh & làm thủ tục giải ngân miễn phí.
          </p>
        </div>

        {/* Quick Filter by Major City */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80 shrink-0">
          {[
            { label: "Tất cả", value: "ALL" },
            { label: "TP. Hồ Chí Minh", value: "HCM" },
            { label: "Hà Nội", value: "HN" },
            { label: "Đà Nẵng", value: "DN" },
          ].map((city) => (
            <button
              key={city.value}
              onClick={() => setSelectedCity(city.value)}
              className={`px-3.5 py-1.5 text-xs font-black rounded-xl transition-all cursor-pointer ${
                selectedCity === city.value
                  ? "bg-emerald-600 text-white shadow-xs scale-105"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bankers Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBankers.slice(0, 6).map((banker) => (
          <div
            key={banker.id}
            className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-500/40"
          >
            {/* Top ambient highlight */}
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-500/10 blur-xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

            <div>
              {/* Header: Avatar + Bank Info */}
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-400 to-emerald-200 shadow-md">
                    {banker.avatarUrl ? (
                      <Image
                        src={banker.avatarUrl}
                        alt={banker.userName ?? "Banker"}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-full border-2 border-white object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-700 to-teal-800 text-white font-black text-xl border-2 border-white">
                        {(banker.userName ?? "B")[0]}
                      </div>
                    )}
                  </div>

                  {banker.isVerified && (
                    <span
                      title="Đã xác thực KYC"
                      className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-[10px] text-white font-black border-2 border-white shadow-md animate-shimmer-pulse"
                    >
                      ✓
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-900 truncate group-hover:text-emerald-700 transition-colors">
                      {banker.userName ?? "Chuyên viên Tín dụng"}
                    </h3>
                    <span className="shrink-0 inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-black text-emerald-800 border border-emerald-300/40">
                      VIP
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs font-semibold text-slate-500 truncate">
                    {banker.title || "Trưởng phòng Tín dụng"}
                  </p>

                  {banker.bankName && (
                    <div className="mt-1.5 flex items-center gap-1.5 w-fit rounded-lg bg-slate-50 px-2 py-0.5 border border-slate-200/60">
                      {banker.bankLogoUrl ? (
                        <Image
                          src={banker.bankLogoUrl}
                          alt={banker.bankName}
                          width={14}
                          height={14}
                          className="h-3.5 w-3.5 object-contain"
                        />
                      ) : (
                        <span className="text-[10px]">🏦</span>
                      )}
                      <span className="text-[11px] font-extrabold text-emerald-800 truncate">
                        {banker.bankName}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Rating & Location Tag */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-slate-50/90 p-2.5 border border-slate-200/50">
                <div className="flex items-center gap-1.5">
                  <span className="text-amber-500 text-sm font-bold">★</span>
                  <span className="text-xs font-black text-slate-800">
                    {banker.rating > 0 ? banker.rating.toFixed(1) : "5.0"}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    ({banker.reviewCount || 15} đánh giá)
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                  📍 {banker.cityName || "Toàn quốc"}
                </span>
              </div>

              {/* Bio summary */}
              <p className="mt-3 line-clamp-2 text-xs text-slate-600 font-medium leading-relaxed bg-emerald-50/20 p-2.5 rounded-xl border border-emerald-500/10">
                {banker.bio || "Chuyên tư vấn các gói vay mua nhà, vay thế chấp và bảo lãnh dự án lãi suất ưu đãi tốt nhất."}
              </p>
            </div>

            {/* CTA action */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
              <Link
                href={`/banker/${banker.slug}`}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-2.5 px-4 text-xs font-black text-white shadow-md shadow-emerald-500/15 transition-all hover:from-emerald-700 hover:to-teal-700 active:scale-95"
              >
                <span>Nhận Tư Vấn Trực Tiếp</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom link to full directory */}
      <div className="mt-8 flex items-center justify-center">
        <Link
          href="/danh-sach-bankers"
          className="inline-flex items-center gap-2 rounded-2xl bg-white border border-emerald-500/30 px-6 py-3 text-xs md:text-sm font-black text-emerald-800 shadow-sm hover:bg-emerald-50/60 hover:border-emerald-500 transition-all group"
        >
          <span>Xem Danh Bạ 300+ Banker Uy Tín Toàn Quốc</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
