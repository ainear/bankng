import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function NationalRatesOpengraphImage() {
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
          background: "linear-gradient(135deg, #022c22 0%, #064e3b 50%, #0f172a 100%)",
          color: "white",
        }}
      >
        {/* Header */}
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
            TOAN QUOC 63 TINH THANH
          </div>
        </div>

        {/* Center Title */}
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
            DU LIEU LAI SUAT NIEM YET CHINH THUC 2026
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "52px",
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-1px",
              maxWidth: "1000px",
              marginBottom: "16px",
            }}
          >
            Bang So Sanh Lai Suat 33 Ngan Hang Viet Nam
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#cbd5e1",
              fontWeight: 600,
              lineHeight: 1.4,
              maxWidth: "850px",
            }}
          >
            Cap nhat chi tiet lai suat tiet kiem, lai suat vay mua nha, vay mua xe va kinh doanh tu Big4 va TMCP hang dau.
          </div>
        </div>

        {/* Bottom Feature Badges */}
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
            <span style={{ fontSize: "16px", fontWeight: 700 }}>33 Ngan Hang</span>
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
            <span style={{ fontSize: "16px", fontWeight: 700 }}>180+ Ky Han &amp; Goi Vay</span>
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
            <span style={{ fontSize: "16px", fontWeight: 700 }}>Cap Nhat Hang Ngay</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
