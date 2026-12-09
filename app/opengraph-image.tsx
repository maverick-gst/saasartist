import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sai Teja Gangapuram — I build systems that give people power";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
        }}
      >
        {/* Blue accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: "linear-gradient(90deg, #2563eb, #3b82f6, #2563eb)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
            borderRadius: "16px",
            background: "#2563eb",
            marginBottom: "28px",
            fontSize: "26px",
            fontWeight: 700,
            color: "white",
          }}
        >
          STG
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "48px",
            fontWeight: 700,
            color: "#f8fafc",
            textAlign: "center",
            lineHeight: 1.2,
            marginBottom: "12px",
          }}
        >
          Sai Teja Gangapuram
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "24px",
            color: "#94a3b8",
            textAlign: "center",
            maxWidth: "700px",
            lineHeight: 1.5,
          }}
        >
          I build systems that give people power over the systems that govern their lives
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#64748b",
          }}
        >
          <span>saasartist.com</span>
          <span>·</span>
          <span>Founder, AIQuity Life</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
