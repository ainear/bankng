import { describe, it, expect, vi } from "vitest";
import { formatTelegramLeadMessage, sendTelegramLeadNotification, escapeTelegramHtml } from "./telegram";

describe("telegram notifications", () => {
  it("escapes HTML characters correctly", () => {
    expect(escapeTelegramHtml("A < B & C > D")).toBe("A &lt; B &amp; C &gt; D");
  });

  it("formats lead message with full details", () => {
    const formatted = formatTelegramLeadMessage({
      name: "Nguyễn Văn A",
      phone: "0912345678",
      email: "vana@example.com",
      provinceCode: "HCM",
      contextType: "bank",
      contextSlug: "vietcombank",
      bankerName: "Trần Thị Mai Phương",
      message: "Cần tư vấn gói vay 2 tỷ mua nhà",
      sourcePage: "/bank/vietcombank",
    });

    expect(formatted).toContain("Nguyễn Văn A");
    expect(formatted).toContain("0912345678");
    expect(formatted).toContain("vana@example.com");
    expect(formatted).toContain("Tư vấn Ngân hàng (vietcombank)");
    expect(formatted).toContain("Trần Thị Mai Phương");
    expect(formatted).toContain("Cần tư vấn gói vay 2 tỷ mua nhà");
    expect(formatted).toContain("https://banker-lovat.vercel.app/leads");
  });

  it("returns gracefully without error when credentials are not configured", async () => {
    const result = await sendTelegramLeadNotification(
      { name: "Test User", phone: "0900000000" },
      { botToken: "", chatId: "" }
    );
    expect(result.success).toBe(false);
    expect(result.error).toBe("Telegram credentials missing");
  });

  it("calls fetch correctly when credentials are provided", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    const result = await sendTelegramLeadNotification(
      { name: "Test User", phone: "0900000000" },
      {
        botToken: "123456:ABC-DEF",
        chatId: "-100123456789",
        fetchFn: mockFetch as any,
      }
    );

    expect(result.success).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.telegram.org/bot123456:ABC-DEF/sendMessage",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
    );
  });
});
