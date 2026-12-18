import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "BizBein Innovations | Websites & Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #07173a 0%, #12307a 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, color: "#ffa94d" }}>
          BIZBEIN INNOVATIONS PVT. LTD. · ZIRAKPUR, PUNJAB
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 18, lineHeight: 1.1 }}>
          Websites & digital marketing that grow your business.
        </div>
        <div style={{ fontSize: 28, marginTop: 24, opacity: 0.9 }}>
          Websites · Instagram · SEO · Digital Marketing
        </div>
      </div>
    ),
    size
  );
}
