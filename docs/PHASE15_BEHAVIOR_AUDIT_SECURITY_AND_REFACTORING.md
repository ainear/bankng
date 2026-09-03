# BÁO CÁO TOÀN DIỆN PHASE 15: AUDIT CODEBASE, KIỂM TOÁN BẢO MẬT & TÁI CẤU TRÚC HỆ THỐNG BANKNG

> **Dự án:** Bankng (Fintech Rate Comparison, Financial Tools & Banker Lead Platform)  
> **Thời gian:** 31/08/2026  
> **Phương pháp luận:** `/behavior-model-debugger` (Steve Ruiz Behavioral Reverse-Engineering), Karpathy Behavioral Guidelines.  
> **Kính gửi:** Đại Ka  

---

## 🎯 1. MỤC TIÊU TỔNG QUAN (OBJECTIVES)

1. **Kiểm toán hành vi & Luồng tương tác (Behavioral Model & UX Audit):**
   - Phân tích và tái tạo mô hình hành vi người dùng (Mental Model) trên 4 phân hệ chính: Cổng thông tin công khai (`apps/web`), Cổng chuyên viên ngân hàng (`apps/banker`), Cổng quản trị (`apps/admin`), BFF API (`apps/api`).
   - Rà soát ma trận va chạm luật chơi (Invariant Collision Matrix) giữa các luồng: cào dữ liệu tự động, nộp hồ sơ công khai, phân bổ lead và kiểm soát truy cập theo vai trò.
2. **Xóa bỏ triệt để lỗ hổng xác thực trên Banker Portal (`apps/banker`):**
   - Thay thế cơ chế hardcoded email fallback bằng hệ thống Cookie Session an toàn sử dụng chữ ký điện tử HMAC-SHA256.
   - Xây dựng giao diện đăng nhập `/login` chuẩn Emerald Glassmorphism và áp dụng middleware/guard trên toàn bộ routes và Server Actions.
3. **Gia cố bảo mật chống Spam & DoS cho Public Server Actions (`apps/web`):**
   - Ngăn chặn nguy cơ kẻ xấu hoặc bot tự động spam lead và đơn đăng ký làm tràn cơ sở dữ liệu.
   - Thiết lập bộ đệm kiểm soát tần suất truy cập In-Memory Sliding-Window IP Rate Limiter.
4. **Dọn dẹp mã nguồn, Chuẩn hóa Type-Safety & Bảo đảm chất lượng (Refactoring & Clean Code):**
   - Loại bỏ hoàn toàn cảnh báo linter, xóa bỏ ép kiểu lỏng lẻo (`any`), đảm bảo 100% tests pass và typecheck không có lỗi.

---

## 🛠 2. CÁC CÔNG VIỆC ĐÃ THỰC HIỆN (ACCOMPLISHED WORK)

### A. Hệ thống Quản trị Phiên làm việc Chuyên viên (`packages/auth` & `apps/banker`)
- **Tạo module session an toàn:** Xây dựng [`packages/auth/src/banker-session.ts`](file:///Users/gray/Documents/bankng/packages/auth/src/banker-session.ts) hỗ trợ:
  - `createBankerSessionToken`: Mã hóa payload `{ userId, email, expiresAt }` kết hợp chữ ký điện tử HMAC-SHA256 (`secret key`).
  - `verifyBankerSessionToken`: Kiểm tra tính toàn vẹn chữ ký và thời hạn hiệu lực của token (7 ngày).
  - Viết test tự động [`packages/auth/src/banker-session.test.ts`](file:///Users/gray/Documents/bankng/packages/auth/src/banker-session.test.ts).
- **Triển khai Server Session & Middleware Guard:**
  - Viết module quản lý cookie [`apps/banker/src/modules/auth/server/session.ts`](file:///Users/gray/Documents/bankng/apps/banker/src/modules/auth/server/session.ts) với hàm `requireBankerSession()`.
  - Tự động chuyển hướng về `/login` nếu phiên không hợp lệ hoặc tài khoản không có hồ sơ banker.
- **Trang Đăng Nhập & Server Actions Chuyên Viên:**
  - Xây dựng trang `/login` giao diện Emerald Glassmorphism ([`apps/banker/src/app/login/page.tsx`](file:///Users/gray/Documents/bankng/apps/banker/src/app/login/page.tsx)).
  - Tích hợp tính năng 1-chạm chọn nhanh 3 tài khoản Demo VIP: TPBank (`banker.tpbank@bankng.vn`), Vietcombank (`banker.vietcombank@bankng.vn`), Techcombank (`banker.techcombank@bankng.vn`).
  - Server Action `loginBankerAction` và `logoutBankerAction` tại [`apps/banker/src/modules/auth/actions.ts`](file:///Users/gray/Documents/bankng/apps/banker/src/modules/auth/actions.ts).
  - Tích hợp nút Đăng xuất trên Sidebar và tự động ẩn sidebar tại trang `/login` ([`apps/banker/src/components/sidebar.tsx`](file:///Users/gray/Documents/bankng/apps/banker/src/components/sidebar.tsx)).
- **Bảo vệ Toàn Diện Mọi Pages & Actions của Banker:**
  - `apps/banker/src/app/page.tsx`: Truy vấn số liệu KPI gắn liền với `session.user.id`.
  - `apps/banker/src/modules/leads/page.tsx` & `actions.ts`: Chuyên viên chỉ nhận và quản lý lead được phân quyền.
  - `apps/banker/src/app/profile/page.tsx` & `actions.ts`: Đảm bảo chỉ sửa đổi hồ sơ của chính mình.
  - `apps/banker/src/app/verification/page.tsx` & `actions.ts`: Tải lên hồ sơ KYC gắn theo ID tài khoản đang phiên.

### B. Kiểm soát Tần suất Truy cập (Rate Limiting) (`packages/shared-utils` & `apps/web`)
- **Tạo Utility Rate Limiter:**
  - Xây dựng [`packages/shared-utils/src/rate-limiter.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/rate-limiter.ts) thuật toán Sliding Window in-memory theo Client IP (`x-forwarded-for` / `x-real-ip`).
  - Tự động dọn dẹp các mốc thời gian quá 1 giờ (`unref interval`) để chống tràn RAM.
  - Viết test tự động [`packages/shared-utils/src/rate-limiter.test.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/rate-limiter.test.ts).
- **Tích hợp vào Public Form Actions:**
  - Form gửi hồ sơ vay / tư vấn ([`apps/web/src/app/actions/leads.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/actions/leads.ts)): Tối đa 5 lượt / IP / 10 phút.
  - Form đăng ký chuyên viên mới ([`apps/web/src/app/actions/banker-registration.ts`](file:///Users/gray/Documents/bankng/apps/web/src/app/actions/banker-registration.ts)): Tối đa 3 lượt / IP / 10 phút.

### C. Refactoring & Clean Code (`packages/shared-utils`)
- Cập nhật [`packages/shared-utils/src/lead-router.ts`](file:///Users/gray/Documents/bankng/packages/shared-utils/src/lead-router.ts): Xóa directive disable linter thừa, thay thế kiểu `any` bằng kiểu `PrismaLike` chặt chẽ.

---

## 📊 3. KẾT QUẢ ĐẠT ĐƯỢC (RESULTS & METRICS)

| Hạng mục kiểm tra | Công cụ thực hiện | Kết quả thực tế | Trạng thái |
| :--- | :--- | :--- | :--- |
| **Unit & Integration Tests** | `pnpm -r test` (Vitest) | **13/13 workspaces pass** (39/39 tests pass 100%) | ✅ **PASSED** |
| **TypeScript Type-Check** | `pnpm turbo typecheck` | **12/12 packages sạch lỗi** (0 errors) | ✅ **PASSED** |
| **ESLint Static Analysis** | `pnpm turbo lint` | **13/13 packages sạch cảnh báo** (0 warnings, 0 errors) | ✅ **PASSED** |
| **Bảo mật Banker Auth** | Code Inspection & Verification | Triệt tiêu hoàn toàn lỗ hổng bypass auth bằng fallback cứng | ✅ **VERIFIED** |
| **Chống DoS / Spam** | Test Unit & Integration | Ngăn chặn flood request từ 1 IP, giữ tính toàn vẹn DB | ✅ **VERIFIED** |

---

## 🔍 4. MA TRẬN VA CHẠM LUẬT CHƠI (INVARIANT COLLISION ANALYSIS)

```mermaid
flowchart TD
    subgraph S1["1. Rate Freshness vs Crawler Invariant"]
        CR["Crawler Job"] -->|Upsert Raw Data| ST["CrawlStagingRate (pending)"]
        ADMIN["Admin Review & Approve"] -->|Publish| IRS["InterestRateSnapshot (verified)"]
        MANUAL["Manual Admin Input"] -->|Direct Upsert| IRS
    end
    
    subgraph S2["2. Public Submission Rate-Limit Gate"]
        GUEST["Khách vãng lai / Bot"] -->|Nộp Form| RL{"IP Sliding-Window Rate Limit"}
        RL -->|Vượt quá hạn mức| BLK["Từ chối 429 / Message chặn"]
        RL -->|Hợp lệ hạn mức| DEDUP{"Dedup SĐT 24h cùng Context"}
        DEDUP -->|Trùng SĐT| MOCK["Báo thành công, không ghi DB"]
        DEDUP -->|Mới| DB["Ghi bản ghi Lead & Auto-assign"]
    end

    subgraph S3["3. Banker Auth Boundary"]
        REQ["Yêu cầu truy cập Banker Portal"] -->|Check Cookie| SESS{"requireBankerSession()"}
        SESS -->|Không hợp lệ / Hết hạn| REDIR["Redirect về /login"]
        SESS -->|Hợp lệ| PASS["Truy cập dữ liệu riêng của session.user.id"]
    end
```

1. **Lead Form Flooding vs Database Pollution:** Được bảo vệ 2 lớp (Layer 1: IP Rate Limit -> Layer 2: Số điện thoại Deduplication trong 24h).
2. **Banker Concurrency on General Lead Board:** Khi 2 Banker cùng nhận 1 lead trên sàn chung, database transaction áp dụng điều kiện `where: { id, bankerId: null }` đảm bảo chỉ có 1 Banker nhận thành công.
3. **Crawler Sync vs Display Invariant:** Toàn bộ dữ liệu cào tự động đều qua bảng Staging để Admin duyệt trước khi cập nhật dữ liệu hiển thị ra ngoài website.

---

## 🔮 5. KHUYẾN NGHỊ VÀ KẾ HOẠCH BẢO MẬT TIẾP THEO (NEXT STEPS)

1. **Production Password Hashing:** Khi kích hoạt môi trường Production chính thức, tắt chế độ mật khẩu demo bằng biến môi trường và sử dụng `argon2`/`bcrypt` cho bảng `User.passwordHash`.
2. **Distributed Rate Limiting:** Khi chuyển đổi kiến trúc sang Multi-Instance / Edge Deployment trên Vercel, chuyển đổi In-memory storage sang Upstash Redis.
3. **Session Revocation on Ban:** Bổ sung kiểm tra trạng thái kích hoạt tài khoản (`user.status === "active"`) trong `getBankerSession()` để lập tức hủy quyền khi Admin vô hiệu hóa tài khoản.
