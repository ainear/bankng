import { ImageResponse } from "next/og";
import { getProvinceBySlug } from "@/modules/public/province-map";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function ProvinceOpengraphImage({
  params,
}: {
  params: Promise<{ "tinh-thanh": string }>;
}) {
  const { "tinh-thanh": slug } = await params;
  const province = getProvinceBySlug(slug);

  const provinceName = province?.name || "Tinh Thanh";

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
          background: "linear-gradient(135deg, #064e3b 0%, #065f46 50%, #042f2e 100%)",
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
              background: "rgba(16, 185, 129, 0.25)",
              border: "1px solid rgba(52, 211, 153, 0.5)",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: "14px",
              fontWeight: 800,
              color: "#a7f3d0",
            }}
          >
            KHU VUC: {provinceName.toUpperCase()}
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
            BANG TRA CUU LAI SUAT TRUC TUYEN 2026
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "50px",
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-1px",
              maxWidth: "1000px",
              marginBottom: "16px",
            }}
          >
            Lai Suat Ngan Hang Tot Nhat Tai {provinceName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#e2e8f0",
              fontWeight: 600,
              lineHeight: 1.4,
              maxWidth: "850px",
            }}
          >
            So sanh lai suat tiet kiem va vay von tai cac chi nhanh {provinceName}. Ket noi truc tiep chuyen vien tin dung tai dia ban.
          </div>
        </div>

        {/* Bottom Feature Badges */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.12)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              marginRight: "20px",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>33 Ngan Hang Cap Nhat</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.12)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              marginRight: "20px",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>Banker Xac Thuc</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.12)",
              borderRadius: "16px",
              padding: "12px 24px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <span style={{ fontSize: "16px", fontWeight: 700 }}>Tu Van Mien Phi 100%</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
