"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { submitBankerRegistration, type BankerRegistrationState } from "@/app/actions/banker-registration";

const initialState: BankerRegistrationState = {
  success: false,
  message: "",
};

const PROVINCES = [
  { value: "", label: "Chọn tỉnh / thành phố hoạt động" },
  { value: "HN", label: "Hà Nội" },
  { value: "HCM", label: "Hồ Chí Minh" },
  { value: "DN", label: "Đà Nẵng" },
  { value: "HP", label: "Hải Phòng" },
  { value: "CT", label: "Cần Thơ" },
  { value: "BD", label: "Bình Dương" },
  { value: "DNI", label: "Đồng Nai" },
  { value: "QNH", label: "Quảng Ninh" },
  { value: "KHA", label: "Khánh Hòa" },
  { value: "OTHER", label: "Tỉnh / Thành khác" },
];

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all hover:from-emerald-700 hover:to-teal-800 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0"
    >
      {pending ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Đang gửi hồ sơ xác thực...</span>
        </>
      ) : (
        <>
          <span>Gửi hồ sơ đăng ký Banker VIP</span>
          <span>→</span>
        </>
      )}
    </button>
  );
}

interface BankOption {
  id: string;
  name: string;
  shortName: string | null;
}

export function BankerRegistrationFormClient({ banks }: { banks: BankOption[] }) {
  const [state, formAction] = useActionState(submitBankerRegistration, initialState);

  if (state.success) {
    return (
      <div className="glass-panel-elevated rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto border border-emerald-500/20 shadow-2xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-4xl text-emerald-600 border border-emerald-500/30 mb-6">
          ✓
        </div>
        <h2 className="text-2xl font-black text-slate-900">Gửi Hồ Sơ Thành Công!</h2>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          {state.message}
        </p>
        
        <div className="mt-6 rounded-2xl bg-emerald-50/60 border border-emerald-100 p-4 text-left text-xs text-emerald-900 space-y-2">
          <div className="font-bold flex items-center gap-1.5 text-emerald-800">
            <span>🛡️</span>
            <span>Quy trình kích hoạt tài khoản Banker:</span>
          </div>
          <p>1. Ban kiểm duyệt Bankng sẽ liên hệ qua số điện thoại đăng ký trong vòng 24 giờ.</p>
          <p>2. Xác minh thẻ nhân viên / quyết định bổ nhiệm tại ngân hàng trực thuộc.</p>
          <p>3. Kích hoạt huy hiệu Verified 3D và cấp quyền truy cập Cổng Banker Leads CRM.</p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            ← Về Trang chủ
          </Link>
          <Link
            href="/danh-sach-bankers"
            className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors shadow-xs"
          >
            Xem Mạng lưới Banker
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="glass-panel-elevated space-y-5 rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/80 shadow-xl">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Họ tên */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Họ và tên <span className="text-emerald-600">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            required
            minLength={2}
            placeholder="VD: Nguyễn Văn Hùng"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
          />
          {state.errors?.fullName && (
            <p className="mt-1 text-xs font-medium text-rose-600">{state.errors.fullName}</p>
          )}
        </div>

        {/* Số điện thoại */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Số điện thoại di động <span className="text-emerald-600">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            placeholder="VD: 0988 123 456"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
          />
          {state.errors?.phone && (
            <p className="mt-1 text-xs font-medium text-rose-600">{state.errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Email */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Email công việc / cá nhân <span className="text-emerald-600">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="VD: hung.nv@tpbank.com.vn"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
          />
          {state.errors?.email && (
            <p className="mt-1 text-xs font-medium text-rose-600">{state.errors.email}</p>
          )}
        </div>

        {/* Ngân hàng trực thuộc */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Ngân hàng đang công tác <span className="text-emerald-600">*</span>
          </label>
          <select
            name="bankId"
            required
            defaultValue=""
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 font-medium"
          >
            <option value="" disabled>-- Chọn ngân hàng công tác --</option>
            {banks.map((b) => (
              <option key={b.id} value={b.id}>
                {b.shortName ? `${b.name} (${b.shortName})` : b.name}
              </option>
            ))}
          </select>
          {state.errors?.bankId && (
            <p className="mt-1 text-xs font-medium text-rose-600">{state.errors.bankId}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Chức danh */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Chức vụ / Vị trí hiện tại
          </label>
          <input
            type="text"
            name="title"
            placeholder="VD: Chuyên viên Tín dụng Bán lẻ / Trưởng nhóm"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Tỉnh / Thành */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Khu vực hoạt động chính
          </label>
          <select
            name="provinceCode"
            defaultValue=""
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 font-medium"
          >
            {PROVINCES.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      {state.message && !state.success && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          ⚠️ {state.message}
        </div>
      )}

      <div className="pt-2">
        <SubmitButton />
      </div>

      <p className="text-center text-xs text-slate-500 leading-relaxed">
        Bằng việc nhấn Đăng ký, bạn đồng ý với{" "}
        <Link href="/dieu-khoan" className="text-emerald-700 underline font-semibold hover:text-emerald-800">
          Quy tắc ứng xử Chuyên viên
        </Link>{" "}
        và cam kết bảo mật thông tin khách hàng theo tiêu chuẩn của Bankng.
      </p>
    </form>
  );
}
