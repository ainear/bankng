import Link from "next/link";
import { getBanks } from "@/app/actions/banker-registration";
import { BankerRegistrationFormClient } from "./registration-form-client";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata = {
  title: "Đăng Ký Chuyên Viên Tư Vấn Banker VIP | Bankng",
  description: "Trở thành Chuyên viên Ngân hàng đối tác được xác thực trên nền tảng Bankng. Tiếp cận hàng nghìn khách hàng tiềm năng có nhu cầu vay vốn & tiết kiệm mỗi tháng.",
};

export default async function BankerRegistrationPage() {
  const banks = await getBanks();

  return (
    <main className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)]">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6 lg:py-12">
        <Breadcrumb
          items={[
            { label: "Trang chủ", href: "/" },
            { label: "Chuyên viên tư vấn", href: "/danh-sach-bankers" },
            { label: "Đăng ký gia nhập mạng lưới" },
          ]}
        />

        {/* Hero Header */}
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-800">
            <span>🛡️</span>
            <span>Cổng Đăng Ký Chuyên Viên Ngân Hàng 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Gia Nhập Mạng Lưới <span className="bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">Banker VIP</span>
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Kết nối trực tiếp với khách hàng có nhu cầu vay mua nhà, vay mua xe và gửi tiết kiệm được phân phối tự động theo đúng khu vực & ngân hàng bạn công tác.
          </p>
        </section>

        {/* Benefits 3-Card Grid */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass-panel rounded-2xl p-5 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <div className="font-bold text-sm text-slate-900">Leads Khách Hàng Chuẩn</div>
            <div className="text-xs text-slate-500 mt-1">
              Khách hàng chủ động gửi yêu cầu so sánh gói vay và để lại thông tin liên hệ.
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-center">
            <div className="text-2xl mb-2">💎</div>
            <div className="font-bold text-sm text-slate-900">Huy Hiệu Verified 3D</div>
            <div className="text-xs text-slate-500 mt-1">
              Xây dựng thương hiệu cá nhân uy tín, hiển thị nổi bật trên toàn hệ thống Bankng.
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-center">
            <div className="text-2xl mb-2">⚡</div>
            <div className="font-bold text-sm text-slate-900">Cổng Quản Trị CRM</div>
            <div className="text-xs text-slate-500 mt-1">
              Theo dõi trạng thái tiếp cận khách hàng, phân loại lead và tiếp nhận đánh giá sao.
            </div>
          </div>
        </div>

        {/* Form Registration */}
        <BankerRegistrationFormClient banks={banks} />

        {/* Footer Support */}
        <div className="text-center text-xs text-slate-500 space-y-2">
          <p>Bạn đã có tài khoản chuyên viên được xác thực?</p>
          <div className="flex justify-center gap-4">
            <Link href="/danh-sach-bankers" className="font-semibold text-emerald-700 hover:underline">
              Xem danh bạ Chuyên viên →
            </Link>
            <Link href="/" className="font-semibold text-slate-600 hover:underline">
              Về Trang chủ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
