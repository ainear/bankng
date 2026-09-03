# Báo Cáo Kỹ Thuật Phase 15: SEO Programmatic, Tỷ Giá & Giá Vàng Real-Time, Telegram Lead Notification

> **Dự án:** Bankng (Fintech Rate Comparison, Financial Tools & Banker Lead Platform)  
> **Thời gian:** 03/09/2026  
> **Nhánh thực hiện:** `feat/phase15-seo-og-fx-gold-telegram`  
> **Phương pháp áp dụng:** `/vibe-engineering-workflow`, `/vibe-git-manager`, `/behavior-model-debugger`, Karpathy Behavioral Guidelines.  
> **Kính gửi:** Đại Ka  

---

## 🎯 1. MỤC TIÊU GIAI ĐOẠN 15 (PHASE 15 OBJECTIVES)

1. **SEO Programmatic & OpenGraph Dynamic Social Preview:**
   - Tự động sinh ảnh đại diện mạng xã hội (OG Image) kích thước chuẩn 1200x630px cho từng ngân hàng (`/bank/[slug]`), bảng lãi suất toàn quốc (`/lai-suat`) và theo 63 tỉnh thành (`/lai-suat/[tinh-thanh]`) bằng `next/og` (ImageResponse).
   - Tích hợp Structured Data Schema (JSON-LD) cho Google Rich Results (`WebSite`, `Organization`, `BankOrCreditUnion`, `FinancialService`, `BreadcrumbList`, `FAQPage`).
2. **Widget Tỷ Giá Ngoại Tệ & Giá Vàng Real-Time:**
   - Xây dựng component tra cứu dữ liệu thị trường trực tuyến tương đương `nganhang.com` với 11 đồng ngoại tệ chủ chốt (USD, EUR, JPY, GBP, AUD, SGD, CAD, CHF, CNY, THB, KRW) và 8 thương hiệu vàng (SJC, DOJI, PNJ, Bảo Tín Minh Châu).
3. **Hệ Thống Thông Báo Lead Real-Time Qua Telegram Webhook:**
   - Tích hợp thông báo tự động về nhóm Telegram ngay khi có khách hàng gửi form tư vấn vay vốn / tiết kiệm hoặc đăng ký mở thẻ.

---

## 🛠 2. DANH MỤC THỰC THI & THAY ĐỔI MÃ NGUỒN

### A. Hạ tầng Telegram Lead Notification (`packages/shared-utils` & `apps/web`)
- Xây dựng [`packages/shared-utils/src/telegram.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/telegram.ts):
  - Hàm `escapeTelegramHtml`: Chống lỗi parse ký tự HTML đặc biệt trong tên, lời nhắn của khách.
  - Hàm `formatTelegramLeadMessage`: Trực quan hóa thông tin lead dạng HTML có kèm link dẫn trực tiếp đến Banker Portal.
  - Hàm `sendTelegramLeadNotification`: Gửi request tới Telegram Bot API với cơ chế fail-safe (không block transaction của khách hàng nếu mạng chập chờn hoặc chưa cấu hình token).
- Tích hợp vào Server Action [`apps/web/src/app/actions/leads.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/actions/leads.ts) và API route [`apps/web/src/app/api/leads/route.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/api/leads/route.ts).
- Viết bộ kiểm thử tự động [`packages/shared-utils/src/telegram.test.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/telegram.test.ts) (4 tests pass 100%).

### B. Widget Tỷ Giá Ngoại Tệ & Giá Vàng Real-Time (`apps/web`)
- Xây dựng module dữ liệu [`apps/web/src/modules/public/market-rates.ts`](file:///Users/gray/Documents/bankng/apps/web/src/modules/public/market-rates.ts):
  - Bảng tỷ giá ngoại tệ: Mã tiền tệ, cờ quốc gia, giá mua tiền mặt, mua chuyển khoản, giá bán ra, % biến động.
  - Bảng giá vàng: Tên sản phẩm, thương hiệu, giá mua vào, bán ra (triệu đ/lượng), khoảng chênh lệch.
- Xây dựng Client Component [`apps/web/src/components/fx-gold-widget.tsx`](file:///Users/gray/Documents/bankng/apps/web/src/components/fx-gold-widget.tsx):
  - Giao diện Emerald Glassmorphism, chuyển đổi tab mượt mà, thanh tìm kiếm tức thì, đồng hồ cập nhật thời gian thực.
- Nhúng trực tiếp vào Trang chủ [`apps/web/src/app/page.tsx`](file:///Users/gray/Documents/bankng/apps/web/src/app/page.tsx).

### C. SEO Programmatic & Dynamic OpenGraph (`apps/web`)
- Xây dựng các route động sinh ảnh OG 1200x630px:
  - [`apps/web/src/app/bank/[slug]/opengraph-image.tsx`](file:///Users/gray/Documents/bankng/apps/web/src/app/bank/[slug]/opengraph-image.tsx)
  - [`apps/web/src/app/lai-suat/[tinh-thanh]/opengraph-image.tsx`](file:///Users/gray/Documents/bankng/apps/web/src/app/lai-suat/[tinh-thanh]/opengraph-image.tsx)
  - [`apps/web/src/app/lai-suat/opengraph-image.tsx`](file:///Users/gray/Documents/bankng/apps/web/src/app/lai-suat/opengraph-image.tsx)
- Cấu hình JSON-LD Schema:
  - `apps/web/src/app/page.tsx`: Schema `WebSite` & `Organization`.
  - `apps/web/src/app/lai-suat/page.tsx`: Schema `BreadcrumbList`, `FinancialService` & `FAQPage`.
  - `apps/web/src/app/lai-suat/[tinh-thanh]/page.tsx`: Schema `BreadcrumbList` & `FinancialService` định danh theo từng tỉnh thành.

---

## 📊 3. BẢNG TỔNG HỢP KIỂM THỬ KỸ THUẬT

| Hạng mục kiểm thử | Lệnh thực thi | Kết quả | Ghi chú |
|---|---|---|---|
| **TypeScript Typecheck** | `pnpm typecheck` | ✅ **PASSED** | 12/12 packages sạch lỗi hoàn toàn |
| **Unit & Integration Tests** | `pnpm test` | ✅ **PASSED** | 13/13 packages, 100% tests pass |
| **Next.js Production Build** | `pnpm --filter @bankng/web build` | ✅ **PASSED** | 135 static & dynamic pages compiled |

---

## 🌿 4. CHIẾN LƯỢC GIT & QUY TRÌNH PULL REQUEST (`/vibe-git-manager`)

- **Nhánh đang làm việc:** `feat/phase15-seo-og-fx-gold-telegram`
- **Quy trình khuyến nghị:** 
  1. Commit toàn bộ thay đổi lên nhánh feature với thông điệp chuẩn Lore protocol.
  2. Push nhánh lên GitHub remote (`origin`).
  3. Mở Pull Request hoặc merge trực tiếp vào `main` sau khi Đại Ka kiểm tra nghiệm thu.
