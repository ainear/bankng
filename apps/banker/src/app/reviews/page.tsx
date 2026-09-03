import { prisma } from "@bankng/db";
import { requireBankerSession } from "@/modules/auth/server/session";

export const dynamic = "force-dynamic";

async function getBankerReviews(bankerId: string) {
  try {
    return await prisma.bankerReview.findMany({
      where: { bankerId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  } catch {
    return [];
  }
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export default async function ReviewsPage() {
  const session = await requireBankerSession();
  const banker = session.banker;
  const reviews = await getBankerReviews(banker.id);
  const rating = Number(banker?.rating ?? 5.0);
  const reviewCount = banker?.reviewCount ?? reviews.length;

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-800 mb-2">
          <span>⭐</span>
          <span>Uy Tín & Đánh Giá Khách Hàng</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Phản Hồi & Điểm Đánh Giá Chuyên Viên
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Tổng hợp điểm số và nhận xét từ khách hàng sau khi hoàn tất tư vấn gói tài chính.
        </p>
      </div>

      {/* Overview Rating Hero Card */}
      <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-emerald-500/25">
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center justify-center h-28 w-28 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-800 text-white shadow-xl shadow-emerald-700/20">
            <span className="text-4xl font-black">{rating.toFixed(1)}</span>
            <div className="flex text-amber-300 text-xs mt-1">★★★★★</div>
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Hạng Đánh Giá Xuất Sắc</span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-500/20">
                TOP 5%
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              Dựa trên <strong>{reviewCount}</strong> lượt khách hàng đã phản hồi sau khi tư vấn vay mua nhà, vay tiêu dùng và gửi tiết kiệm.
            </p>
            <div className="mt-3 flex items-center gap-4 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1">✓ 100% Khách hàng hài lòng</span>
              <span className="flex items-center gap-1">⚡ Phản hồi trong 15p</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">Chi Tiết Đánh Giá Từ Khách Hàng</h2>
          <span className="text-xs text-slate-500 font-medium">{reviews.length} nhận xét mới nhất</span>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center space-y-3">
            <div className="text-4xl">🌟</div>
            <div className="text-base font-bold text-slate-800">Chưa có đánh giá nào</div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Khi khách hàng hoàn tất tư vấn qua các lead được gán, họ sẽ nhận được tin nhắn đánh giá sao và phản hồi hiển thị tại đây.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 hover:border-emerald-500/30 transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-400 text-sm">
                      {"★".repeat(r.rating) + "☆".repeat(Math.max(0, 5 - r.rating))}
                    </div>
                    <span className="text-xs font-bold text-slate-800">{r.rating}.0 / 5.0</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{formatDate(r.createdAt)}</span>
                </div>
                {r.comment && (
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    &ldquo;{r.comment}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
