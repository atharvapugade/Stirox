import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.companyName} — Engineering Digital Possibilities`;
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#FFFFFF",
          color: "#0B0E14",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(37, 99, 235, 0.08), transparent 46%), radial-gradient(circle at 12% 88%, rgba(11, 14, 20, 0.04), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.26em",
            color: "#4B5565",
            fontWeight: 600,
          }}
        >
          <span>STIROX TECHNOLOGIES PVT. LTD.</span>
          <span style={{ color: "#0B0E14" }}>SOFTWARE &amp; AI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Engineering Digital Possibilities. Empowering Business Growth.
          </div>
          <div style={{ fontSize: 24, color: "#4B5565", lineHeight: 1.4 }}>
            Custom Software &middot; Web &amp; Mobile Platforms &middot; Applied AI &middot; Cloud Architecture
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E4E8F0",
            paddingTop: "24px",
            fontSize: 19,
            color: "#4B5565",
          }}
        >
          <span>Enterprise Software &amp; Digital Transformation</span>
          <span style={{ color: "#0B0E14" }}>stiroxtechnologies.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
