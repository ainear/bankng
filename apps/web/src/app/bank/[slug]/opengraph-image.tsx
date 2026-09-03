import { ImageResponse } from "next/og";
import { getPublicBank } from "@/modules/public/data";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function BankOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bank = await getPublicBank(slug);

  const bankName = bank?.name || "Ngan Hang Thuong Mai";
  const shortName = bank?.shortName || bankName;
  const productCount = bank?.products?.length || 5;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: "linear-gradient(135deg, #064e3b 0%, #022c22 60%, #0f172a 100%)",
          color: "white",
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#10b981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "24px",
                color: "white",
                marginRight: "16px",
              }}
            >
              B
            </div>
            <span style={{ fontSize: "32px", fontWeight: 900 }}>Bankng</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(16, 185, 129, 0.2)",
              border: "1px solid rgba(52, 211, 153, 0.4)",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: "14px",
              fontWeight: 800,
              color: "#6ee7b7",
            }}
          >
            NIEM YET CHINH THUC 2026
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "16px",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#34d399",
              marginBottom: "12px",
            }}
          >
            HO SO TAI CHINH &amp; LAI SUAT MOI NHAT
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "48px",
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-1px",
              maxWidth: "950px",
              marginBottom: "16px",
            }}
          >
            {bankName} ({shortName})
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#cbd5e1",
              fontWeight: 600,
              lineHeight: 1.4,
              maxWidth: "850px",
            }}
          >
            So sanh lai suat vay mua nha, vay mua xe, gui tiet kiem va bieu phi chi tiet. Ho tro ket noi Chuyen vien Tin dung Banker VIP.
          </div>
        </div>

        {/* Bottom Metrics Pills */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              marginRight: "20px",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>
              {productCount}+ Goi Tai Chinh
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              marginRight: "20px",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>
              Xac Thuc Tin Dung VIP
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>
              Phe Duyet 24h
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
