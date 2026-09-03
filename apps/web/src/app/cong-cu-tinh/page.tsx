import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Công cụ tính tài chính chuyên nghiệp | Bankng",
  description:
    "Bộ 12 công cụ tính toán tài chính chuyên sâu: Lương Gross-Net, Thuế TNCN, Lãi vay mua nhà/xe, Khoản vay tối đa, Điều kiện NOXH, Lãi tiết kiệm... Chuẩn xác, cập nhật mới nhất.",
  keywords: [
    "công cụ tính tài chính",
    "máy tính tài chính",
    "gross net",
    "thuế tncn",
    "tính lãi vay",
    "vay mua nhà",
    "vay mua xe",
    "khoản vay tối đa",
    "nhà ở xã hội",
  ],
};

// Static ISR for instant Edge CDN cache (TTFB < 30ms)
export const revalidate = 86400;

interface ToolItem {
  title: string;
  description: string;
  href: string;
  emoji: string;
  isReady: boolean;
}

interface ToolGroup {
  categoryName: string;
  icon: string;
  tools: ToolItem[];
}

const TOOL_GROUPS: ToolGroup[] = [
  {
    categoryName: "Tiền lương & Thuế",
    icon: "💼",
    tools: [
      {
        title: "Quy đổi lương Gross-Net",
        description: "Quy đổi lương Gross sang Net và ngược lại, tự động tính BHXH và Thuế TNCN theo vùng tối thiểu mới nhất.",
        href: "/cong-cu-tinh/luong-gross-net",
        emoji: "💵",
        isReady: true,
      },
      {
        title: "Tính Thuế thu nhập cá nhân",
        description: "Tính thuế TNCN và so sánh biểu thuế 7 bậc hiện hành với 5 bậc cải cách dự kiến.",
        href: "/cong-cu-tinh/tinh-thue-tncn",
        emoji: "⚖️",
        isReady: true,
      },
    ],
  },
  {
    categoryName: "Tín dụng & Vay vốn",
    icon: "🏦",
    tools: [
      {
        title: "Tính khoản vay tối đa (DTI)",
        description: "Ước tính số tiền vay tối đa ngân hàng cấp dựa trên thu nhập và chỉ số DTI an toàn của bạn.",
        href: "/cong-cu-tinh/tinh-khoan-vay-toi-da",
        emoji: "📈",
        isReady: true,
      },
      {
        title: "Tính lãi vay mua nhà",
        description: "Tính lịch trả nợ vay mua nhà với số tiền gốc trả đều và tiền lãi giảm dần theo dư nợ thực tế.",
        href: "/danh-gia-nhanh/vay-mua-nha",
        emoji: "🏠",
        isReady: true,
      },
      {
        title: "Tính lãi vay mua ô tô",
        description: "Tính toán khoản vay mua xe trả góp theo thời gian từ 1 đến 8 năm với bảng phân bổ chi tiết.",
        href: "/danh-gia-nhanh/vay-mua-xe",
        emoji: "🚗",
        isReady: true,
      },
      {
        title: "Lãi vay vốn kinh doanh",
        description: "Tính lịch trả nợ vay vốn kinh doanh, vốn lưu động theo hạn mức và lãi suất ưu đãi.",
        href: "/danh-gia-nhanh/vay-kinh-doanh",
        emoji: "🏗️",
        isReady: true,
      },
      {
        title: "Tính lãi vay tín chấp",
        description: "Ước tính khoản vay tiêu dùng tín chấp theo lương không cần tài sản đảm bảo.",
        href: "/danh-gia-nhanh/vay-tin-chap",
        emoji: "💳",
        isReady: true,
      },
    ],
  },
  {
    categoryName: "Gửi tiết kiệm",
    icon: "💰",
    tools: [
      {
        title: "Tính lãi suất tiết kiệm",
        description: "Tính toán số tiền lãi nhận được khi gửi tiết kiệm lãi đơn/lãi kép, đối chiếu 33 ngân hàng tốt nhất.",
        href: "/danh-gia-nhanh/tiet-kiem",
        emoji: "🪙",
        isReady: true,
      },
      {
        title: "So sánh bảng lãi suất thị trường",
        description: "Tra cứu ma trận lãi suất tiết kiệm trực tiếp từ 33 ngân hàng theo các kỳ hạn 1T đến 36T.",
        href: "/lai-suat",
        emoji: "📊",
        isReady: true,
      },
    ],
  },
  {
    categoryName: "Nhà đất & Tín nhiệm",
    icon: "🏢",
    tools: [
      {
        title: "Điều kiện mua Nhà ở xã hội",
        description: "Bài trắc nghiệm kiểm tra nhanh bạn có thuộc đối tượng và đủ điều kiện mua NOXH theo quy định Luật mới.",
        href: "/cong-cu-tinh/kiem-tra-dieu-kien-nha-o-xa-hoi",
        emoji: "🏢",
        isReady: true,
      },
      {
        title: "Chấm điểm tín dụng cá nhân (CIC)",
        description: "Mô phỏng chấm điểm xếp hạng tín dụng từ A++ đến D, ước tính tỷ lệ phê duyệt hồ sơ vay.",
        href: "/cham-diem-tin-dung",
        emoji: "🎯",
        isReady: true,
      },
    ],
  },
  {
    categoryName: "Thẻ tín dụng",
    icon: "💳",
    tools: [
      {
        title: "So sánh các dòng Thẻ tín dụng",
        description: "Khám phá các dòng thẻ cashback, hoàn tiền, tích điểm dặm bay và miễn phí thường niên tốt nhất.",
        href: "/compare/the-tin-dung",
        emoji: "💳",
        isReady: true,
      },
    ],
  },
];

export default function FinancialToolsPage() {
  return (
    <main className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)] pb-16">
      {/* Decorative gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] h-[70%] w-[50%] rounded-full bg-[var(--bankng-primary)]/5 blur-[120px]" />
        <div className="absolute top-[30%] -right-[15%] h-[60%] w-[55%] rounded-full bg-[var(--bankng-primary)]/5 blur-[120px]" />
      </div>

      <section className="mx-auto max-w-5xl px-6 py-12">
        {/* Header - Glassmorphic Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/10 bg-white/70 backdrop-blur-xl p-8 md:p-12 shadow-sm mb-10">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
          <div className="relative max-w-3xl text-center md:text-left">
            <span className="rounded-full bg-emerald-100/80 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-emerald-800 border border-emerald-200/50">
              🧮 Máy tính tài chính AI
            </span>
            <h1 className="mt-5 text-3xl md:text-4xl font-black tracking-tight text-[var(--bankng-text-primary)] leading-tight">
              Công cụ Tính Tài chính Chuyên sâu
            </h1>
            <p className="mt-3 text-sm md:text-base font-semibold text-slate-600 leading-relaxed max-w-2xl">
              Hỗ trợ sếp và người dùng tự động tính toán tiền lương, thuế, lãi suất tiết kiệm và lập lịch trả nợ vay ngân hàng chuẩn xác 100%.
            </p>
          </div>
        </div>

        {/* Tools Directory */}
        <div className="space-y-10">
          {TOOL_GROUPS.map((group) => (
            <div key={group.categoryName} className="glass-panel rounded-3xl p-8 shadow-sm">
              <div className="mb-6 flex items-center gap-3 border-b border-emerald-500/10 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-2xl shadow-xs border border-emerald-200/30">
                  {group.icon}
                </span>
                <h2 className="text-lg font-black text-[var(--bankng-text-primary)] tracking-tight">
                  {group.categoryName}
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {group.tools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group relative flex flex-col justify-between rounded-2xl border border-emerald-500/10 bg-white/80 backdrop-blur-md p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/5 active:scale-[0.99]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl border border-emerald-200/20 transition-transform group-hover:scale-110 duration-300">
                        {tool.emoji}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-extrabold text-[var(--bankng-text-primary)] group-hover:text-emerald-700 transition-colors leading-snug">
                            {tool.title}
                          </h3>
                          {tool.isReady ? (
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[9px] font-black tracking-wider text-emerald-800 uppercase border border-emerald-200/50">
                              Mới ✨
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-bold text-slate-500 uppercase border border-slate-200/50">
                              Chuẩn
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--bankng-text-secondary)] font-semibold">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Support Banner Card */}
        <div className="mt-12 rounded-2xl border border-emerald-500/10 bg-white/70 backdrop-blur-xl p-8 text-center md:text-left shadow-xs relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-black tracking-tight">Cần hỗ trợ phân tích hồ sơ tín dụng?</h3>
              <p className="mt-2 text-sm text-[var(--bankng-text-secondary)] max-w-xl font-semibold leading-relaxed">
                Bên cạnh các công cụ tính tự động, mạng lưới nhân viên ngân hàng của Bankng luôn sẵn sàng tư vấn trực tiếp 1-1 miễn phí cho bạn.
              </p>
            </div>
            <Link
              href="/danh-sach-bankers"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--bankng-primary)] px-6 text-sm font-black text-white shadow-md shadow-emerald-500/10 hover:bg-[var(--bankng-primary-hover)] hover:shadow-lg hover:shadow-emerald-500/15 transition-all active:scale-95 cursor-pointer"
            >
              Kết nối với Banker ngay →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
