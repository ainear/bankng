"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import type { RateMatrixRow } from "../rate-matrix";
import { cleanLogoUrl } from "../../../components/bank-logo-helper";

type Props = {
  rows: RateMatrixRow[];
  terms: string[];
};

function getFreshnessLabel(effectiveFrom: Date, now: Date) {
  const ageDays = (now.getTime() - effectiveFrom.getTime()) / (1000 * 60 * 60 * 24);
  if (ageDays <= 7) return { label: "Mới", tone: "success" as const };
  if (ageDays <= 30) return { label: "Gần đây", tone: "warning" as const };
  return { label: "Cũ", tone: "danger" as const };
}

const TERM_LABELS: Record<string, string> = {
  "1": "1 tháng",
  "3": "3 tháng",
  "6": "6 tháng",
  "9": "9 tháng",
  "12": "12 tháng",
  "24": "24 tháng",
  "36": "36 tháng",
};

const BANK_TYPE_OPTIONS = [
  { value: "all", label: "Tất cả các ngân hàng" },
  { value: "big4", label: "Big 4 (VCB, BIDV, CTG, Agri)" },
  { value: "private", label: "Ngân hàng TMCP Tư nhân" },
  { value: "foreign", label: "Ngân hàng Nước ngoài" },
];

export function RateTable({ rows: initialRows, terms }: Props) {
  const [bankType, setBankType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortTerm, setSortTerm] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const now = useMemo(() => new Date(), []);

  // Filter rows by bank type and search term
  const filteredRows = useMemo(() => {
    return initialRows.filter((row) => {
      // Type filter
      let typeMatch = true;
      if (bankType === "big4") typeMatch = isBig4(row.bankSlug);
      else if (bankType === "private") typeMatch = isPrivate(row.bankSlug);
      else if (bankType === "foreign") typeMatch = isForeign(row.bankSlug);

      if (!typeMatch) return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const name = (row.bankName || "").toLowerCase();
        const shortName = (row.bankShortName || "").toLowerCase();
        return name.includes(q) || shortName.includes(q);
      }

      return true;
    });
  }, [initialRows, bankType, searchQuery]);

  // Sort rows by rate
  const sortedRows = useMemo(() => {
    if (!sortTerm) return filteredRows;
    return [...filteredRows].sort((a, b) => {
      const aRate = a.rates[sortTerm]?.rateValue ?? -1;
      const bRate = b.rates[sortTerm]?.rateValue ?? -1;
      return sortDir === "desc" ? bRate - aRate : aRate - bRate;
    });
  }, [filteredRows, sortTerm, sortDir]);

  // Highlight top rate for each term
  const bestRatePerTerm = useMemo(() => {
    const bests: Record<string, number> = {};
    for (const term of terms) {
      const rates = filteredRows
        .map((r) => r.rates[term]?.rateValue ?? 0)
        .filter((v) => v > 0);
      bests[term] = rates.length > 0 ? Math.max(...rates) : 0;
    }
    return bests;
  }, [filteredRows, terms]);

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Table Control Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white/70 border border-emerald-500/15 backdrop-blur-md shadow-xs">
        {/* Quick Search */}
        <div className="relative flex-1 min-w-[220px]">
          <input
            type="text"
            placeholder="🔍 Tìm nhanh ngân hàng (VD: MBBank, VCB...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 rounded-xl border border-slate-200/80 bg-white px-3.5 text-xs md:text-sm font-semibold text-slate-700 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Bank Type Selector */}
        <div className="flex items-center gap-2">
          <select
            value={bankType}
            onChange={(e) => setBankType(e.target.value)}
            className="h-10 rounded-xl border border-slate-200/80 bg-white px-3.5 text-xs md:text-sm font-bold text-slate-700 outline-none shadow-xs transition-all focus:border-emerald-500 cursor-pointer"
          >
            {BANK_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                🏦 {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Rate Matrix Table with Sticky Column */}
      {sortedRows.length === 0 ? (
        <div className="py-12 text-center rounded-2xl border border-dashed border-slate-200 bg-white/50">
          <span className="text-3xl">🔍</span>
          <p className="mt-2 text-sm font-bold text-slate-500">
            Không tìm thấy ngân hàng nào khớp với tiêu chí tìm kiếm.
          </p>
        </div>
      ) : (
        <div className="relative overflow-x-auto rounded-2xl border border-emerald-500/20 bg-white/90 backdrop-blur-md shadow-lg shadow-emerald-500/5 custom-scrollbar">
          <table className="min-w-full text-sm border-collapse text-left">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 via-emerald-50/20 to-slate-50 text-slate-900 border-b border-emerald-500/15">
                {/* Sticky Left Column 1: Index */}
                <th className="sticky left-0 z-20 bg-slate-50/95 backdrop-blur-md px-3 py-3.5 font-black text-slate-600 w-10 text-center border-r border-slate-100">
                  #
                </th>
                {/* Sticky Left Column 2: Bank */}
                <th className="sticky left-10 z-20 bg-slate-50/95 backdrop-blur-md px-4 py-3.5 font-black text-slate-800 min-w-[160px] md:min-w-[190px] border-r border-emerald-500/10 sticky-shadow">
                  Ngân hàng
                </th>
                {/* Dynamic Term Rate Columns */}
                {terms.map((term) => {
                  const isSorted = sortTerm === term;
                  return (
                    <th
                      key={term}
                      className={`cursor-pointer px-3.5 py-3.5 text-right font-black transition-all hover:bg-emerald-50/50 ${
                        isSorted ? "bg-emerald-50 text-emerald-800" : "text-slate-700"
                      }`}
                      onClick={() => {
                        if (sortTerm === term) {
                          if (sortDir === "desc") setSortDir("asc");
                          else {
                            setSortTerm(null);
                            setSortDir("desc");
                          }
                        } else {
                          setSortTerm(term);
                          setSortDir("desc");
                        }
                      }}
                    >
                      <div className="flex flex-col items-end gap-1">
                        <span className="whitespace-nowrap font-black">{TERM_LABELS[term] ?? `${term}T`}</span>
                        <div className="flex items-center gap-0.5 text-[10px]">
                          {isSorted ? (
                            <span className="font-extrabold text-emerald-700">
                              {sortDir === "desc" ? "▼ cao" : "▲ thấp"}
                            </span>
                          ) : (
                            <span className="text-slate-400 font-medium">⇅ lọc</span>
                          )}
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {sortedRows.map((row, idx) => (
                <tr
                  key={row.bankSlug}
                  className="group hover:bg-emerald-50/30 transition-colors duration-150"
                >
                  {/* Sticky Col 1: Index */}
                  <td className="sticky left-0 z-10 bg-white/95 group-hover:bg-emerald-50/50 backdrop-blur-md px-3 py-3.5 text-center text-xs font-bold text-slate-400 border-r border-slate-100">
                    {idx + 1}
                  </td>
                  {/* Sticky Col 2: Bank Info */}
                  <td className="sticky left-10 z-10 bg-white/95 group-hover:bg-emerald-50/50 backdrop-blur-md px-4 py-3.5 border-r border-emerald-500/10 sticky-shadow">
                    <Link
                      href={`/bank/${row.bankSlug}`}
                      className="flex items-center gap-2.5 font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors"
                    >
                      {cleanLogoUrl(row.bankLogoUrl) ? (
                        <Image
                          src={cleanLogoUrl(row.bankLogoUrl)!}
                          alt={row.bankName}
                          width={28}
                          height={28}
                          className="h-7 w-7 rounded-lg object-contain border border-slate-100/80 bg-white p-0.5 shadow-2xs"
                        />
                      ) : (
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs shadow-2xs">
                          {row.bankShortName?.[0] ?? row.bankName[0]}
                        </div>
                      )}
                      <span className="whitespace-nowrap text-xs md:text-sm">
                        {row.bankShortName ?? row.bankName}
                      </span>
                    </Link>
                  </td>

                  {/* Rate values */}
                  {terms.map((term) => {
                    const rate = row.rates[term];
                    if (!rate) {
                      return (
                        <td key={term} className="px-3.5 py-3.5 text-center text-slate-300 font-medium">
                          —
                        </td>
                      );
                    }
                    const isBest = rate.rateValue === bestRatePerTerm[term] && rate.rateValue > 0;
                    const freshness = getFreshnessLabel(rate.effectiveFrom, now);

                    return (
                      <td
                        key={term}
                        className={`px-3.5 py-3.5 text-right transition-colors ${
                          isBest ? "bg-emerald-50/50" : ""
                        }`}
                      >
                        <div className="flex flex-col items-end gap-1">
                          <div className="flex items-center gap-1.5">
                            {isBest && (
                              <span className="rounded-md bg-gradient-to-r from-emerald-600 to-teal-600 px-1.5 py-0.5 text-[8px] font-black tracking-wider text-white uppercase shadow-xs animate-shimmer-pulse">
                                TOP
                              </span>
                            )}
                            <span
                              className={`font-black text-sm md:text-base ${
                                isBest ? "text-emerald-700" : "text-slate-800"
                              }`}
                            >
                              {rate.rateValue.toFixed(2)}%
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-bold border ${
                              freshness.tone === "success"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : freshness.tone === "warning"
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-rose-50 text-rose-700 border-rose-200"
                            }`}
                          >
                            {freshness.label}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function isBig4(slug: string) {
  return ["vietcombank", "vietinbank", "bidv", "agribank"].includes(slug);
}

function isForeign(slug: string) {
  return [
    "shinhanbank",
    "standardchartered",
    "citibank",
    "hsbc",
    "publicbank",
    "cimb",
    "uob",
    "hongleong",
    "woori",
  ].includes(slug);
}

function isPrivate(slug: string) {
  return !isBig4(slug) && !isForeign(slug);
}