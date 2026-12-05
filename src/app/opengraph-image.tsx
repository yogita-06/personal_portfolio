import { ImageResponse } from "next/og";

export const alt =
  "Yogita Jha — AI Engineer, Automation Specialist & Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#080B12",
          backgroundImage:
            "radial-gradient(circle at 80% 18%, rgba(99, 102, 241, 0.28), transparent 45%), radial-gradient(circle at 18% 82%, rgba(34, 211, 238, 0.16), transparent 45%)",
          color: "#F8FAFC",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(99, 102, 241, 0.25)",
                border: "1px solid rgba(99, 102, 241, 0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              YJ
            </div>
            <div style={{ fontSize: "24px", fontWeight: 600 }}>Yogita Jha</div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(34, 211, 238, 0.45)",
              background: "rgba(34, 211, 238, 0.1)",
              color: "#22D3EE",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            AI Automation &amp; Full-Stack Systems
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
            }}
          >
            I Build AI-Powered Systems That Help Businesses Grow, Automate and
            Scale.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94A3B8",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Custom AI Agents &bull; Voice Receptionists &bull; CRM Automation
            &bull; Conversion Websites
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <div>Independent Solutions Partner &bull; USA, UK, Canada &amp; UAE</div>
          <div style={{ color: "#22D3EE", fontWeight: 600 }}>
            Book a Free Strategy Call
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
