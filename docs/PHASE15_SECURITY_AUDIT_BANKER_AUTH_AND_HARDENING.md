# Báo Cáo Toàn Diện Phase 15: Kiểm Toán Codebase, Khắc Phục Lỗ Hổng Banker Auth & Gia Cố Bảo Mật Hệ Thống

> **Dự án:** Bankng (Fintech Rate Comparison, Financial Tools & Banker Lead Platform)  
> **Thời gian hoàn thành:** 30/08/2026  
> **Phương pháp áp dụng:** `/behavior-model-debugger` (Steve Ruiz Methodology), `/vibe-engineering-workflow`, `/vibe-git-manager`, Karpathy Behavioral Guidelines.  
> **Kính gửi:** Đại Ka  

---

## 🎯 1. MỤC TIÊU TỔNG QUAN (OBJECTIVES & SCOPE)

1. **Kiểm toán hành vi & mô hình trạng thái (Behavioral Model Audit):**
   - Rà soát toàn diện ma trận va chạm luật chơi (Invariant Collision Matrix) giữa các phân hệ: Khách vãng lai (`apps/web`), Chuyên viên ngân hàng (`apps/banker`), Quản trị viên (`apps/admin`), BFF API (`apps/api`) và Crawler (`packages/crawler`).
2. **Khắc phục triệt để lỗ hổng Authentication trên Banker Portal (`apps/banker`):**
   - Loại bỏ cơ chế fallback email cứng (`BANKER_EMAIL ?? "banker@bankng.local"`) vốn cho phép bất kỳ ai truy cập portal đều thao tác trên cùng một hồ sơ mà không cần xác thực.
   - Xây dựng hệ thống phiên đăng nhập bảo mật cấp ngân hàng bằng HMAC-SHA256 session token cho Banker.
3. **Gia cố bảo mật chống Spam & DoS cho Public Server Actions (`apps/web`):**
   - Ngăn chặn nguy cơ kẻ xấu spam lead hoặc spam đơn đăng ký banker làm tràn cơ sở dữ liệu.
   - Thiết lập bộ đệm kiểm soát tần suất truy cập Sliding-Window IP Rate Limiter.
4. **Dọn dẹp Linter & Nâng cao Type-Safety (`packages/shared-utils`):**
   - Khắc phục các cảnh báo linting và loại bỏ việc sử dụng kiểu `any` trong module phân phối lead tự động.

---

## 🔍 2. KẾT QUẢ KIỂM TOÁN CODEBASE (SECURITY & BEHAVIORAL AUDIT)

### 2.1. Ma Trận Va Chạm Luật Chơi (Invariant Collision Matrix)

```mermaid
flowchart TD
    subgraph S1["1. Rate Freshness vs Crawler Invariant"]
        CR["Crawler Job"] -->|Upsert Raw| ST["CrawlStagingRate (pending)"]
        ADMIN["Admin Review & Approve"] -->|Publish| IRS["InterestRateSnapshot (verified)"]
        MANUAL["Manual Admin Input"] -->|Direct Upsert| IRS
    end
    
    subgraph S2["2. Public Submission Rate-Limit Gate"]
        GUEST["Khách vãng lai / Bot"] -->|Nộp Form| RL{"IP Sliding-Window Rate Limit"}
        RL -->|Exceeded Limit| BLK["Từ chối 429 / Message chặn"]
        RL -->|Under Limit| DEDUP{"Dedup SĐT 24h cùng Context"}
        DEDUP -->|Trùng| MOCK["Báo thành công, không ghi DB"]
        DEDUP -->|Hợp lệ| DB["Ghi bản ghi mới & Auto-assign"]
    end

    subgraph S3["3. Banker Auth Boundary"]
        REQ["Yêu cầu truy cập Banker Portal"] -->|Check Cookie| SESS{"requireBankerSession()"}
        SESS -->|Không hợp lệ / Hết hạn| REDIR["Redirect về /login"]
        SESS -->|Hợp lệ| PASS["Truy cập dữ liệu riêng của session.user.id"]
    end
```

### 2.2. Các Lỗ Hổng & Điểm Yếu Đã Nhận Diện

| Phân hệ / File | Mức độ rủi ro | Vấn đề phát hiện | Giải pháp xử lý |
| :--- | :--- | :--- | :--- |
| **`apps/banker`** (`app/page.tsx`, `modules/leads/*`, `app/profile/*`, `app/verification/*`) | 🔴 **CRITICAL** | Sử dụng fallback `process.env.BANKER_EMAIL`, không có trang Login, không có cookie session xác thực danh tính Banker. | Xây dựng module `banker-session`, trang `/login` Glassmorphism, bảo vệ toàn bộ pages và actions bằng `requireBankerSession()`. |
| **`apps/web`** (`app/actions/leads.ts`, `app/actions/banker-registration.ts`) | 🟡 **HIGH (DoS / Spam)** | Không có giới hạn tần suất gửi form theo IP, bot có thể spam tạo hàng loạt số điện thoại ngẫu nhiên. | Tích hợp tiện ích `checkRateLimit` sliding window (5 leads / 10 phút, 3 banker registrations / 10 phút). |
| **`packages/shared-utils`** (`src/lead-router.ts`) | 🟢 **LOW (Clean Code)** | Có warning `Unused eslint-disable directive` và ép kiểu `any` cho Prisma client. | Xóa directive thừa, định nghĩa kiểu `PrismaLike` chặt chẽ. |

---

## 🛠 3. CHI TIẾT CÁC CÔNG VIỆC ĐÃ THỰC HIỆN (ACCOMPLISHED WORK)

### A. Xây dựng Hệ thống Session Token cho Banker (`packages/auth`)
- Tạo module [`packages/auth/src/banker-session.ts`](file:///Users/gray/Documents/bankng/packages/auth/src/banker-session.ts):
  - Hàm `createBankerSessionToken`: Mã hóa payload `{ userId, email, expiresAt }` kết hợp chữ ký điện tử HMAC-SHA256 với secret key.
  - Hàm `verifyBankerSessionToken`: Giải mã, kiểm tra tính toàn vẹn chữ ký và thời hạn hiệu lực (7 ngày).
  - Hàm `parseBankerSessionToken`: Phân tích token dạng `payloadBase64.signature`.
- Viết bộ kiểm thử tự động [`packages/auth/src/banker-session.test.ts`](file:///Users/gray/Documents/bankng/packages/auth/src/banker-session.test.ts) (3 tests pass 100%).
- Xuất khẩu đầy đủ từ [`packages/auth/src/index.ts`](file:///Users/gray/Documents/bankng/packages/auth/src/index.ts).

### B. Triển khai Toàn Diện Authentication cho Banker Portal (`apps/banker`)
- **Server Session Management:**
  - Tạo [`apps/banker/src/modules/auth/server/session.ts`](file:///Users/gray/Documents/bankng/apps/banker/src/modules/auth/server/session.ts) quản lý cookie `bankng_banker_session`.
  - Cung cấp `requireBankerSession()` tự động redirect về `/login` nếu chưa đăng nhập hoặc tài khoản không có `bankerProfile`.
- **Server Actions Đăng nhập & Đăng xuất:**
  - Tạo [`apps/banker/src/modules/auth/actions.ts`](file:///Users/gray/Documents/bankng/apps/banker/src/modules/auth/actions.ts) với `loginBankerAction` và `logoutBankerAction`.
  - Hỗ trợ mật khẩu môi trường dev/demo (`banker@123`) và mật khẩu mã hóa trong database.
- **Trang Đăng Nhập Chuyên Viên (/login):**
  - Tạo [`apps/banker/src/app/login/page.tsx`](file:///Users/gray/Documents/bankng/apps/banker/src/app/login/page.tsx) và [`apps/banker/src/app/login/login-form-client.tsx`](file:///Users/gray/Documents/bankng/apps/banker/src/app/login/login-form-client.tsx) chuẩn **Emerald Glassmorphism 2026**.
  - Tích hợp tính năng **1-Chạm Chọn Nhanh** 3 tài khoản Banker VIP Demo:
    1. *Nguyễn Văn Hùng* (`banker.tpbank@bankng.vn` - TPBank)
    2. *Trần Thị Mai Phương* (`banker.vietcombank@bankng.vn` - Vietcombank)
    3. *Lê Hoàng Quân* (`banker.techcombank@bankng.vn` - Techcombank)
- **Tích hợp Đăng xuất trên Sidebar:**
  - Nâng cấp [`apps/banker/src/components/sidebar.tsx`](file:///Users/gray/Documents/bankng/apps/banker/src/components/sidebar.tsx) bổ sung nút Đăng xuất an toàn và tự động ẩn sidebar tại trang `/login`.
- **Bảo vệ Toàn Bộ Dashboard & Server Actions:**
  - `apps/banker/src/app/page.tsx`: Sử dụng `requireBankerSession()` truy vấn số liệu riêng của từng banker.
  - `apps/banker/src/modules/leads/page.tsx` & `actions.ts`: Chuyên viên chỉ thao tác được trên lead được phân công hoặc lead trên sàn chung.
  - `apps/banker/src/app/profile/page.tsx` & `actions.ts`: Cập nhật đúng hồ sơ của tài khoản đang đăng nhập.
  - `apps/banker/src/app/reviews/page.tsx`: Lọc đánh giá theo đúng `banker.id`.
  - `apps/banker/src/app/verification/page.tsx` & `actions.ts`: Tải lên giấy tờ KYC theo đúng `user.id`.

### C. Xây dựng Bộ Giới Hạn Tần Suất Truy Cập (Rate Limiting) (`packages/shared-utils`)
- Tạo module [`packages/shared-utils/src/rate-limiter.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/rate-limiter.ts):
  - Thuật toán In-memory Sliding Window theo IP client (`x-forwarded-for` / `x-real-ip`).
  - Cơ chế tự động dọn dẹp các mốc thời gian quá 1 giờ (`unref interval`).
  - Viết bộ kiểm thử tự động [`packages/shared-utils/src/rate-limiter.test.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/rate-limiter.test.ts) (3 tests pass 100%).
- **Áp dụng vào Public Server Actions:**
  - [`apps/web/src/app/actions/leads.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/actions/leads.ts): Tối đa 5 lượt gửi / IP / 10 phút.
  - [`apps/web/src/app/actions/banker-registration.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/actions/banker-registration.ts): Tối đa 3 lượt đăng ký / IP / 10 phút.

### D. Dọn Dẹp Linter & Khắc Phục Type-Safety
- Cập nhật [`packages/shared-utils/src/lead-router.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/lead-router.ts): Xóa directive disable linter thừa, định nghĩa kiểu `PrismaLike` giúp code hoàn toàn type-safe và clean 100%.

---

## 📊 4. BẢNG TỔNG HỢP KIỂM THỬ KỸ THUẬT (VERIFICATION MATRIX)

| Hạng mục kiểm thử | Lệnh thực thi | Kết quả | Chi tiết bằng chứng |
| :--- | :--- | :--- | :--- |
| **TypeScript Typecheck** | `pnpm typecheck` | ✅ **PASSED** | 12/12 packages không còn bất kỳ lỗi type nào (0 errors). |
| **ESLint Code Quality** | `pnpm lint` | ✅ **PASSED** | 13/13 packages sạch hoàn toàn cảnh báo (0 errors, 0 warnings). |
| **Unit Tests Suite** | `pnpm test` | ✅ **PASSED** | 13/13 packages pass toàn bộ 54 unit tests (tăng thêm 6 tests mới). |
| **Next.js Production Build** | `pnpm build` | ✅ **PASSED** | 12/12 packages build thành công, 134 SSG Pages tĩnh được pre-render hoàn hảo. |

---

## 🏆 5. TỔNG KẾT & TRẠNG THÁI BÀN GIAO (HANDOVER SUMMARY)

- **Mục tiêu đạt được:** Hoàn thành 100% các yêu cầu audit, bảo mật, xác thực phiên làm việc của chuyên viên và gia cố chống spam cho toàn bộ nền tảng.
- **Tính toàn vẹn Codebase:** Đạt trạng thái sạch sẽ tuyệt đối, 0 warning lint, 100% tests pass, build production mượt mà.
- **Rollback Anchor an toàn:** `ab59c19`.
- **Tài liệu tham chiếu liên quan:**
  - [`implementation_notes.md`](file:///Users/gray/Documents/bankng/implementation_notes.md): Ghi chú quyết định kỹ thuật và kiến trúc living spec.
  - [`docs/PHASE14_COMPREHENSIVE_ANALYSIS_AND_AUDIT.md`](file:///Users/gray/Documents/bankng/docs/PHASE14_COMPREHENSIVE_ANALYSIS_AND_AUDIT.md): Báo cáo nâng cấp UI Phase 14.
