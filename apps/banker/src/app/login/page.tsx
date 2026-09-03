import { BankerLoginFormClient } from "./login-form-client";

export default async function BankerLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const hasError = params.error === "invalid_credentials";
  const missingFields = params.error === "missing_fields";

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[var(--bankng-background)] px-4 py-12 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />

      <div className="glass-panel-elevated relative w-full max-w-md rounded-3xl p-6 sm:p-10 shadow-2xl shadow-emerald-700/10 border border-emerald-500/25">
        {/* Top Tag */}
        <div className="flex items-center justify-between pb-6 border-b border-emerald-500/15">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-black text-lg shadow-md shadow-emerald-600/25">
              👔
            </div>
            <div>
              <div className="text-base font-black text-slate-900 tracking-tight">Banker Portal</div>
              <div className="text-[11px] font-medium text-slate-500">Cổng Quản Trị Khách Hàng 2026</div>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-800 border border-emerald-500/20">
            BANKER
          </span>
        </div>

        <div className="mt-6 mb-6">
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Đăng nhập Banker
          </h1>
          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
            Dành riêng cho chuyên viên tư vấn tài chính & tín dụng ngân hàng quản lý hồ sơ, tiếp nhận leads và nâng hạng uy tín.
          </p>
        </div>

        <BankerLoginFormClient hasError={hasError} missingFields={missingFields} />

        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
          <a
            href="https://bankng-prod.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-700 hover:text-emerald-800 transition-colors inline-flex items-center gap-1"
          >
            <span>Trang chủ Bankng</span>
            <span>↗</span>
          </a>
          <span className="text-slate-400">Bảo mật cấp ngân hàng</span>
        </div>
      </div>
    </main>
  );
}
