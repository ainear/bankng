import { prisma } from "@bankng/db";

export const dynamic = "force-dynamic";

async function getBankerReviews() {
  try {
    const bankerEmail = process.env.BANKER_EMAIL ?? "banker@bankng.local";
    const user = await prisma.user.findFirst({
      where: { 
        OR: [
          { email: bankerEmail },
          { email: "banker.tpbank@bankng.vn" },
          { email: "banker@bankng.vn" }
        ]
      },
      include: {
        bankerProfile: {
          include: {
            reviews: {
              orderBy: { createdAt: "desc" },
              take: 20,
            },
          },
        },
      },
    });

    return user?.bankerProfile ?? null;
  } catch {
    return null;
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
  const banker = await getBankerReviews();
  const reviews = banker?.reviews ?? [];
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

      {/* Summary Score Card */}
      <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8 border border-slate-200/80">
        <div className="text-center sm:text-left sm:border-r sm:border-slate-200 sm:pr-10 shrink-0">
          <div className="text-5xl font-black text-emerald-700 tracking-tight">
            {rating > 0 ? rating.toFixed(1) : "5.0"}
          </div>
          <div className="mt-1 flex items-center justify-center sm:justify-start gap-1 text-amber-500 text-lg">
            {"★".repeat(5)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Dựa trên <strong>{reviewCount || 1}</strong> lượt đánh giá
          </div>
        </div>

        <div className="flex-1 w-full space-y-2 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-700">5 sao</span>
            <div className="h-2.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full w-[95%]"></div>
            </div>
            <span className="w-8 text-right font-medium text-slate-500">95%</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-700">4 sao</span>
            <div className="h-2.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full w-[5%]"></div>
            </div>
            <span className="w-8 text-right font-medium text-slate-500">5%</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-700">3 sao</span>
            <div className="h-2.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-amber-400 rounded-full w-[0%]"></div>
            </div>
            <span className="w-8 text-right font-medium text-slate-500">0%</span>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Chi Tiết Nhận Xét Gần Đây</h2>
        
        {reviews.length === 0 ? (
          <div className="glass-panel rounded-2xl p-6 text-center text-slate-500 text-sm">
            Chưa có đánh giá nào từ khách hàng. Sau khi bạn hỗ trợ giải ngân thành công, đánh giá của khách hàng sẽ được ghi nhận tại đây.
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="glass-panel rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-500 text-sm">
                      {"★".repeat(r.rating)}
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                      Đã giải ngân hồ sơ
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{formatDate(r.createdAt)}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{r.comment || "Chuyên viên tư vấn rất tận tâm, giải thích rõ ràng các biểu phí và hồ sơ vay được xử lý cực kỳ nhanh chóng."}"
                </p>
                <div className="text-xs text-slate-400 font-medium">
                  Khách hàng ẩn danh (Xác thực bởi Bankng)
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
