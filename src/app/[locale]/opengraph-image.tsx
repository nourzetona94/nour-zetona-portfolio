import { ImageResponse } from "next/og";

export const alt =
  "Nour Zetona — Senior Frontend & UI Engineer | UAE On-site/Hybrid & Remote";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const STACK_TAGS = [
  "Next.js App Router",
  "TypeScript",
  "Arabic / RTL",
  "Framer Motion",
  "GSAP & Lenis",
];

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
          padding: "56px",
          backgroundColor: "#EAEAE6",
          color: "#0E0E10",
          fontFamily: "system-ui, -apple-system, sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 18%, rgba(37, 99, 235, 0.14), transparent 48%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                backgroundColor: "#0E0E10",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "17px",
                fontWeight: 700,
                color: "#FAFAFA",
              }}
            >
              NZ
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                color: "#0E0E10",
              }}
            >
              Nour Zetona
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "#F5F5F2",
              border: "1px solid rgba(14, 14, 16, 0.12)",
              fontSize: "15px",
              color: "#52525B",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>UAE (On-site / Hybrid) & Global Remote</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#2563EB",
              fontWeight: 600,
            }}
          >
            Senior Frontend & UI Engineer · Sharjah, UAE
          </span>

          <div
            style={{
              display: "flex",
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#0E0E10",
            }}
          >
            Engineering fast, bilingual SaaS & e-commerce interfaces.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#52525B",
            }}
          >
            6+ years building Next.js App Router applications, multi-tenant
            renderers (Meno, QRHUB), and enterprise Arabic/RTL platforms.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(14, 14, 16, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {STACK_TAGS.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "8px 14px",
                  borderRadius: "9999px",
                  backgroundColor: "#F5F5F2",
                  border: "1px solid rgba(14, 14, 16, 0.12)",
                  fontSize: "15px",
                  color: "#0E0E10",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <span style={{ fontSize: "16px", color: "#2563EB", fontWeight: 600 }}>
            EN / العربية RTL
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
