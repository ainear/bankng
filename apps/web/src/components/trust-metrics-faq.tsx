"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    q: "Lãi suất trên Bankng được cập nhật từ đâu và có chính xác không?",
    a: "Dữ liệu lãi suất trên Bankng được thu thập trực tiếp hàng ngày từ biểu lãi suất niêm yết chính thức của 33 ngân hàng thương mại tại Việt Nam kết hợp với đội ngũ kiểm duyệt dữ liệu chuyên trách. Tất cả biểu lãi suất vay và tiết kiệm đều minh bạch và cập nhật theo thời gian thực.",
  },
  {
    q: "Cách tính lãi suất theo Dư nợ giảm dần khác gì so với Dư nợ gốc ban đầu?",
    a: "Tính theo dư nợ gốc ban đầu nghĩa là tiền lãi mỗi tháng bằng nhau dựa trên số tiền vay lúc đầu. Tính theo dư nợ giảm dần nghĩa là tiền lãi mỗi tháng sẽ giảm dần theo số tiền gốc thực tế còn nợ. Hầu hết các ngân hàng hiện nay áp dụng phương thức dư nợ giảm dần để đảm bảo quyền lợi tối ưu cho người vay.",
  },
  {
    q: "Làm sao để liên hệ và nhận hỗ trợ từ Chuyên viên Banker trên hệ thống?",
    a: "Bạn chỉ cần chọn Banker theo ngân hàng hoặc khu vực sinh sống, bấm 'Nhận Tư Vấn Trực Tiếp' và để lại số điện thoại cùng nhu cầu. Chuyên viên sẽ liên hệ lại qua điện thoại/Zalo trong vòng 15 phút để tư vấn gói vay, thẩm định sơ bộ và hướng dẫn chuẩn bị hồ sơ hoàn toàn miễn phí.",
  },
  {
    q: "Tôi có mất bất kỳ khoản phí nào khi sử dụng Bankng không?",
    a: "Hoàn toàn MIỄN PHÍ. Người dùng sử dụng các công cụ tính toán, so sánh lãi suất và gửi yêu cầu tư vấn tới các Banker trên Bankng không phải chi trả bất kỳ khoản phí dịch vụ nào.",
  },
  {
    q: "Hồ sơ vay mua nhà cần chuẩn bị những giấy tờ cơ bản gì?",
    a: "Hồ sơ gồm 3 nhóm chính: 1) Pháp lý nhân thân (CCCD, sổ hộ khẩu/xác nhận cư trú, giấy đăng ký kết hôn/độc thân); 2) Chứng minh tài chính (Hợp đồng lao động, sao kê lương 3-6 tháng, hoặc giấy phép đăng ký kinh doanh/hóa đơn bán hàng); 3) Giấy tờ tài sản đảm bảo (Sổ hồng, sổ đỏ, hợp đồng mua bán căn hộ/nhà ở).",
  },
];

export function TrustMetricsAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-14 space-y-16">
      {/* Trust & Impact Metrics */}
      <div className="glass-panel-elevated relative rounded-3xl p-8 md:p-12 border border-emerald-500/25 overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-900 px-3.5 py-1 text-xs font-black uppercase tracking-wider border border-emerald-300/40 mb-3">
            📈 Con Số Ấn Tượng
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Niềm Tin Được Khẳng Định Bằng Kết Quả
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-600 font-medium">
            Đồng hành cùng hàng chục ngàn khách hàng đưa ra quyết định tài chính sáng suốt nhất mỗi ngày.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { metric: "50,000+", label: "Lượt so sánh / tháng", desc: "Người dùng tin cậy tra cứu", emoji: "👥" },
            { metric: "33+", label: "Ngân hàng đối tác", desc: "Phủ sóng toàn bộ thị trường VN", emoji: "🏦" },
            { metric: "2,500+", label: "Hồ sơ được giải ngân", desc: "Tổng hạn mức > 3.800 tỷ VNĐ", emoji: "💰" },
            { metric: "100%", label: "Xác thực minh bạch", desc: "Cập nhật dữ liệu hàng ngày", emoji: "🛡️" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-5 text-center transition-all duration-300 hover:scale-105 hover:border-emerald-500/40"
            >
              <div className="text-2xl mb-1">{item.emoji}</div>
              <div className="text-2xl md:text-3xl font-black text-emerald-700 tracking-tight">
                {item.metric}
              </div>
              <div className="text-xs font-black text-slate-800 mt-1">{item.label}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SEO FAQ Accordion */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 text-slate-800 px-3.5 py-1 text-xs font-black uppercase tracking-wider border border-slate-200 mb-3">
            ❓ Giải Đáp Thắc Mắc
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Câu Hỏi Thường Gặp Khi Vay Vốn & Gửi Tiết Kiệm
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Những thông tin quan trọng giúp bạn chuẩn bị tốt nhất trước khi đưa ra quyết định tài chính.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl overflow-hidden transition-all border border-slate-200/80"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-extrabold text-sm md:text-base text-slate-900 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-200/60">
                      Q{index + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <span className={`text-lg transition-transform duration-300 font-bold ${isOpen ? "rotate-180 text-emerald-600" : "text-slate-400"}`}>
                    ⌄
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fadeIn font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <p className="text-xs text-slate-500 font-medium">
            Bạn vẫn còn thắc mắc cần chuyên gia giải đáp?{" "}
            <Link href="/cong-cu-tinh" className="text-emerald-700 font-bold hover:underline">
              Sử dụng 12 Công Cụ Tính Tài Chính →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
