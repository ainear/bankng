export interface TelegramLeadPayload {
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  provinceCode?: string | null;
  sourcePage?: string;
  contextType?: string;
  contextSlug?: string;
  bankerName?: string | null;
}

export function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function formatTelegramLeadMessage(lead: TelegramLeadPayload): string {
  const timeStr = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

  const contextMap: Record<string, string> = {
    bank: "Tư vấn Ngân hàng",
    product: "Gói Sản phẩm",
    calculator: "Công cụ Tính",
    province: "Thị trường Tỉnh thành",
    general: "Tư vấn Tổng hợp",
  };

  const contextLabel = contextMap[lead.contextType || "general"] || lead.contextType || "Tư vấn";
  const slugLabel = lead.contextSlug ? ` (${escapeTelegramHtml(lead.contextSlug)})` : "";

  return [
    `🔔 <b>[BANKNG] CÓ LEAD TƯ VẤN MỚI</b>`,
    ``,
    `👤 <b>Khách hàng:</b> ${escapeTelegramHtml(lead.name)}`,
    `📞 <b>Điện thoại:</b> <code>${escapeTelegramHtml(lead.phone)}</code>`,
    lead.email ? `📧 <b>Email:</b> ${escapeTelegramHtml(lead.email)}` : null,
    lead.provinceCode ? `📍 <b>Khu vực:</b> ${escapeTelegramHtml(lead.provinceCode)}` : null,
    `🎯 <b>Nhu cầu:</b> ${contextLabel}${slugLabel}`,
    lead.bankerName ? `💼 <b>Chỉ định Banker:</b> ${escapeTelegramHtml(lead.bankerName)}` : null,
    lead.message ? `💬 <b>Lời nhắn:</b> <i>"${escapeTelegramHtml(lead.message)}"</i>` : null,
    lead.sourcePage ? `🌐 <b>Nguồn gửi:</b> ${escapeTelegramHtml(lead.sourcePage)}` : null,
    `⏰ <b>Thời gian:</b> ${timeStr}`,
    ``,
    `👉 <a href="https://banker-lovat.vercel.app/leads">Xem hồ sơ trên Banker Portal</a>`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendTelegramLeadNotification(
  lead: TelegramLeadPayload,
  options?: {
    botToken?: string;
    chatId?: string;
    fetchFn?: typeof fetch;
  }
): Promise<{ success: boolean; error?: string }> {
  const token = options?.botToken || process.env.TELEGRAM_BOT_TOKEN;
  const chatId = options?.chatId || process.env.TELEGRAM_CHAT_ID;
  const customFetch = options?.fetchFn || fetch;

  if (!token || !chatId) {
    // Graceful fallback when Telegram env is not yet configured
    console.info(
      "[Telegram Webhook] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured. Skipping notification."
    );
    return { success: false, error: "Telegram credentials missing" };
  }

  try {
    const text = formatTelegramLeadMessage(lead);
    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const response = await customFetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("[Telegram Webhook] Failed to send message:", errorData);
      return { success: false, error: errorData };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[Telegram Webhook] Network exception:", err?.message || err);
    return { success: false, error: err?.message || "Network error" };
  }
}
