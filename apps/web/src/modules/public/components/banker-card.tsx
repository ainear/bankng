import Link from "next/link";
import Image from "next/image";
import { Avatar, Rating } from "@bankng/ui";
import type { BankerProfile } from "../data-bankers";

type Props = {
  banker: BankerProfile;
};

export function BankerCard({ banker }: Props) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-500/20 bg-white/85 p-6 backdrop-blur-xl shadow-lg shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/15">
      {/* Top Ambient Glow */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/10 blur-2xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

      <div>
        {/* Header with Avatar and Bank */}
        <div className="flex items-start gap-4">
          {/* Avatar Container with 3D Ring */}
          <div className="relative shrink-0">
            <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-emerald-200 shadow-md">
              <Avatar
                src={banker.avatarUrl ?? undefined}
                alt={banker.userName ?? "Banker"}
                size="lg"
                className="h-14 w-14 rounded-full border-2 border-white object-cover"
                renderImage={(props) => (
                  <Image
                    src={props.src}
                    alt={props.alt}
                    width={56}
                    height={56}
                    className={props.className}
                    priority={false}
                  />
                )}
              />
            </div>
            {banker.isVerified && (
              <span
                title="Đã xác thực danh tính Banker"
                className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-[10px] text-white font-black border-2 border-white shadow-md animate-shimmer-pulse"
              >
                ✓
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-slate-900 truncate group-hover:text-emerald-700 transition-colors">
                {banker.userName ?? "Chuyên viên Tín dụng"}
              </h3>
              {banker.isVerified && (
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-300/60 px-2 py-0.5 text-[9px] font-black text-emerald-800 tracking-wider uppercase shadow-2xs">
                  <span>VIP</span>
                  <span>✨</span>
                </span>
              )}
            </div>

            {banker.title && (
              <p className="mt-0.5 text-xs font-semibold text-slate-500 truncate">
                {banker.title}
              </p>
            )}

            {/* Bank affiliation */}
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
                <span className="text-xs font-extrabold text-emerald-800 truncate">
                  {banker.bankName}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-slate-50/80 p-2.5 border border-slate-200/50">
          <div className="flex items-center gap-2">
            <Rating value={banker.rating > 0 ? banker.rating : 5} showValue />
            <span className="text-xs font-bold text-slate-600">
              ({banker.reviewCount ?? 12} đánh giá)
            </span>
          </div>
          {banker.cityName && (
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              📍 {banker.cityName}
            </span>
          )}
        </div>

        {/* Bio */}
        {banker.bio && (
          <p className="mt-3.5 line-clamp-2 text-xs text-slate-600 font-medium leading-relaxed bg-emerald-50/25 p-2.5 rounded-xl border border-emerald-500/10">
            {banker.bio}
          </p>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
        <Link
          href={`/banker/${banker.slug}`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-2.5 px-4 text-xs font-black text-white shadow-md shadow-emerald-500/15 transition-all hover:brightness-110 active:scale-95"
        >
          <span>Xem Hồ Sơ & Tư Vấn</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}

