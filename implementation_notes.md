# Phase 15 Implementation Notes: Security Hardening, Banker Auth & Anti-Spam Rate Limiting

**Dự án:** Bankng (Fintech Rate Comparison & Banker Lead Platform)  
**Ngày thực hiện:** 30/08/2026  
**Chủ trì:** Antigravity AI Engineering Team  
**Gửi tới:** Đại Ka  

---

## 1. Unspecified & Implicit Decisions

1. **Dedicated Banker Session Token Architecture (`@bankng/auth`):**
   - Xây dựng module `banker-session.ts` trong `@bankng/auth` với thuật toán HMAC-SHA256 bảo vệ session cookie `bankng_banker_session`.
   - Cung cấp cơ chế `createBankerSessionToken`, `verifyBankerSessionToken`, `parseBankerSessionToken` với timestamp expiration (7 ngày).
2. **Banker Portal Authentication Layer (`apps/banker`):**
   - Loại bỏ hoàn toàn fallback tĩnh `BANKER_EMAIL ?? "banker@bankng.local"`.
   - Tạo server session utility `requireBankerSession()` và `getBankerSession()`, tự động redirect về `/login` nếu phiên đăng nhập không hợp lệ hoặc tài khoản không gắn `bankerProfile`.
   - Tạo trang đăng nhập chuyên viên `/login` chuẩn Emerald Glassmorphism với bộ 1-Click Quick-Fill hỗ trợ 3 tài khoản Banker VIP Demo (TPBank, Vietcombank, Techcombank).
   - Tích hợp nút Đăng xuất an toàn trên Sidebar, bảo vệ toàn bộ các server actions (`updateBankerLeadStatusAction`, `claimBankerLeadAction`, `updateProfileAction`, `saveVerificationDocumentAction`, `mockAdminApprovalAction`).
3. **Sliding-Window IP Rate Limiter (`@bankng/shared-utils`):**
   - Xây dựng `rate-limiter.ts` với cấu trúc in-memory sliding window, tự động dọn dẹp stale records định kỳ.
   - Áp dụng vào Server Actions nộp Lead (`apps/web/src/app/actions/leads.ts`: max 5 submissions / IP / 10 phút) và đăng ký Banker (`apps/web/src/app/actions/banker-registration.ts`: max 3 submissions / IP / 10 phút).
4. **Linter & Type Safety Polish:**
   - Xóa `unused eslint-disable directive` trong `packages/shared-utils/src/lead-router.ts`.
   - Định nghĩa `PrismaLike` type rõ ràng cho hàm `routeLeadToBanker` thay vì sử dụng `any`.

---

## 2. Deviations from Specification

- Không có sai lệch. Tất cả các điểm bảo mật, auth gap và linter warning được xử lý triệt để và an toàn.

---

## 3. Considered Trade-offs

| Giải pháp cân nhắc | Lựa chọn thực tế | Lý do lựa chọn |
|---|---|---|
| Dùng chung Cookie Admin cho cả Banker | Tách riêng `bankng_banker_session` cookie | Phân tách ranh giới bảo mật (Principle of Least Privilege), tránh xung đột session khi một user mở đồng thời Backoffice Admin và Banker Portal trên cùng trình duyệt. |
| Yêu cầu Redis bên ngoài cho Rate Limiting | In-Memory Sliding Window trong `@bankng/shared-utils` | Zero-dependency, khởi chạy nhanh và không phụ thuộc vào hạ tầng bên ngoài trong giai đoạn này, có sẵn seam để cắm Redis/Upstash khi scale. |

---

## 4. Verification Evidence

- `pnpm typecheck`: **12/12 packages PASSED** (0 errors).
- `pnpm lint`: **13/13 packages PASSED** (0 errors, 0 warnings).
- `pnpm test`: **13/13 test suites PASSED** (54/54 tests passed).
- `pnpm build`: **12/12 packages build PASSED**, 134 SSG Pages pre-rendered hoàn hảo.
