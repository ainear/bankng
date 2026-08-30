import { prisma } from "@bankng/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getDashboardData() {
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
        profile: true,
        bankerProfile: {
          include: {
            bank: { select: { name: true, shortName: true, slug: true, logoUrl: true } },
          },
        },
      },
    });

    if (!user?.bankerProfile) {
      return { user, banker: null, leadStats: null, recentLeads: [] };
    }

    const [totalLeads, newLeads, contactedLeads, recentLeads] = await Promise.all([
      prisma.lead.count({ where: { assignedToId: user.id } }),
      prisma.lead.count({ where: { assignedToId: user.id, status: "new" } }),
      prisma.lead.count({ where: { assignedToId: user.id, status: "contacted" } }),
      prisma.lead.findMany({
        where: { assignedToId: user.id },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          phone: true,
          status: true,
          createdAt: true,
          contextType: true,
        },
      }),
    ]);

    return {
      user,
      banker: user.bankerProfile,
      leadStats: { totalLeads, newLeads, contactedLeads },
      recentLeads,
    };
  } catch {
    return { user: null, banker: null, leadStats: null, recentLeads: [] };
  }
}

const STATUS_LABELS: Record<string, { label: string; bg: string; text: string }> = {
  new: { label: "Mới tiếp nhận", bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-800", text: "text-emerald-700" },
  contacted: { label: "Đã liên hệ", bg: "bg-amber-500/10 border-amber-500/20 text-amber-800", text: "text-amber-700" },
  qualified: { label: "Tiềm năng", bg: "bg-teal-500/10 border-teal-500/20 text-teal-800", text: "text-teal-700" },
  closed: { label: "Đã hoàn tất", bg: "bg-slate-100 border-slate-200 text-slate-600", text: "text-slate-600" },
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default async function BankerHomePage() {
  const { user, banker, leadStats, recentLeads } = await getDashboardData();

  const checklist = {
    profile: !!(banker?.title && banker?.bio && banker?.phonePublic && banker?.specialties),
    bank: !!banker?.bankId,
    id: !!(banker?.idCardFront && banker?.idCardBack),
    badge: !!banker?.workBadge,
  };
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = 4;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-800 mb-2">
            <span>🛡️</span>
            <span>Banker CRM Dashboard 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Xin chào, {banker ? (banker.title ? `${banker.title} ` : "") + (user?.profile?.fullName || user?.email?.split("@")[0]) : "Chuyên viên"} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {banker
              ? `Phụ trách tín dụng tại ${banker.bank?.name ?? "Ngân hàng đối tác"} • Khu vực ${banker.cityName || "Toàn quốc"}`
              : "Hồ sơ của bạn đang được khởi tạo trên nền tảng Bankng."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50 transition-colors"
          >
            Chỉnh sửa Hồ sơ
          </Link>
          <Link
            href="/leads"
            className="rounded-xl bg-gradient-to-r from-emerald-700 to-teal-800 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-700/20 hover:from-emerald-800 hover:to-teal-900 transition-all"
          >
            Hộp thư Leads CRM →
          </Link>
        </div>
      </div>

      {/* Verification Status Banner */}
      {banker && (
        banker.isVerified ? (
          <div className="flex items-start gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 shadow-xs transition-all">
            <span className="text-2xl">💎</span>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-extrabold text-emerald-900 text-sm">Tài Khoản Banker VIP Đã Xác Thực (Verified)</p>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-500/30">ACTIVE</span>
              </div>
              <p className="mt-1 text-xs text-emerald-800/90 leading-relaxed">
                Hồ sơ của bạn đang hiển thị ưu tiên trên trang so sánh và danh bạ chuyên viên. Leads khách hàng có nhu cầu vay vốn & tiết kiệm được tự động phân phối thẳng vào inbox.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-amber-500/30 bg-amber-50/70 p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⏳</span>
              <div>
                <p className="font-extrabold text-amber-900 text-sm">Hồ sơ chưa hoàn tất xác minh ({completedCount}/{totalCount} bước)</p>
                <p className="mt-0.5 text-xs text-amber-800/90">
                  Tải lên ảnh thẻ nhân viên / CCCD để kích hoạt tính năng nhận Leads tự động và nhận huy hiệu Verified 3D.
                </p>
              </div>
            </div>
            <Link
              href="/verification"
              className="shrink-0 rounded-xl bg-amber-700 px-4 py-2 text-xs font-bold text-white hover:bg-amber-800 transition-colors"
            >
              Tiếp tục xác minh ({progressPct}%) →
            </Link>
          </div>
        )
      )}

      {/* Metrics 3-Card Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Tổng Leads Được Gán</div>
          <div className="mt-2 text-3xl font-black text-slate-900 tracking-tight">
            {leadStats?.totalLeads ?? 0}
          </div>
          <div className="mt-1 text-xs text-slate-400">Khách hàng liên hệ trực tiếp</div>
        </div>

        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border-emerald-200/80 bg-emerald-50/20">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Leads Mới Cần Liên Hệ</div>
          <div className="mt-2 text-3xl font-black text-emerald-700 tracking-tight">
            {leadStats?.newLeads ?? 0}
          </div>
          <div className="mt-1 text-xs text-emerald-700/80">Khuyến nghị gọi trong 15 phút</div>
        </div>

        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Đã Liên Hệ / Đang Tư Vấn</div>
          <div className="mt-2 text-3xl font-black text-teal-700 tracking-tight">
            {leadStats?.contactedLeads ?? 0}
          </div>
          <div className="mt-1 text-xs text-slate-400">Hồ sơ đang thẩm định</div>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Cập nhật Hồ sơ", href: "/profile", emoji: "👤", desc: "Ảnh đại diện, bio, chuyên môn" },
          { label: "Hộp thư Leads", href: "/leads", emoji: "📬", desc: `${leadStats?.newLeads ?? 0} leads cần xử lý` },
          { label: "Xác minh KYC", href: "/verification", emoji: "🛡️", desc: banker?.isVerified ? "Đã xác minh 100%" : `Tiến trình ${progressPct}%` },
          { label: "Đánh giá & Review", href: "/reviews", emoji: "⭐", desc: `${banker?.reviewCount ?? 0} lượt phản hồi` },
        ].map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="glass-panel group flex items-center gap-3.5 rounded-2xl p-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-500/40"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">{action.emoji}</span>
            <div>
              <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{action.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{action.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Leads Table Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Leads Khách Hàng Gần Đây</h2>
            <p className="text-xs text-slate-500 mt-0.5">Danh sách yêu cầu tư vấn mới nhất gửi đến bạn</p>
          </div>
          <Link href="/leads" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline">
            Xem toàn bộ hộp thư →
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center space-y-2">
            <div className="text-3xl">📭</div>
            <div className="text-sm font-bold text-slate-700">Chưa có leads nào trong hàng đợi</div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Sau khi hồ sơ của bạn hoàn tất xác minh KYC, hệ thống phân phối lead tự động của Bankng sẽ điều phối các yêu cầu vay mua nhà & tiết kiệm trực tiếp tới đây.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                <tr>
                  <th className="px-5 py-3.5">Khách hàng</th>
                  <th className="px-5 py-3.5">Nhu cầu</th>
                  <th className="px-5 py-3.5">Trạng thái</th>
                  <th className="px-5 py-3.5">Thời gian gửi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {recentLeads.map((lead) => {
                  const status = STATUS_LABELS[lead.status] ?? { label: lead.status, bg: "bg-slate-100 text-slate-600", text: "text-slate-600" };
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900">{lead.name}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <span>📞</span>
                          <a href={`tel:${lead.phone}`} className="hover:underline text-emerald-700 font-medium">
                            {lead.phone}
                          </a>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-slate-700">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                          {lead.contextType ?? "Tư vấn chung"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${status.bg}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
