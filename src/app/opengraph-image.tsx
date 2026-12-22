import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0d1b3e",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "72px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decorative circles */}
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "rgba(212, 175, 55, 0.08)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 60,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: "rgba(212, 175, 55, 0.06)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -60,
            bottom: -60,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "rgba(212, 175, 55, 0.05)",
            display: "flex",
          }}
        />

        {/* Gold accent bar */}
        <div
          style={{
            width: 64,
            height: 6,
            background: "#d4af37",
            borderRadius: 3,
            marginBottom: 28,
            display: "flex",
          }}
        />

        {/* School name */}
        <h1
          style={{
            color: "#ffffff",
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.15,
            margin: 0,
            marginBottom: 16,
            letterSpacing: "-0.5px",
            maxWidth: 720,
          }}
        >
          {"HDM Heaven's Dew Montessori"}
        </h1>

        {/* Tagline */}
        <p
          style={{
            color: "#d4af37",
            fontSize: 26,
            fontWeight: 600,
            margin: 0,
            marginBottom: 12,
            letterSpacing: "0.5px",
          }}
        >
          Faith · Diligence · Excellence
        </p>

        {/* Description */}
        <p
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: 20,
            margin: 0,
            marginBottom: 40,
            maxWidth: 640,
            lineHeight: 1.5,
          }}
        >
          {"Koforidua's premier Montessori school — Preschool to Junior High (JHS)"}
        </p>

        {/* Bottom row: domain badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              background: "#d4af37",
              color: "#0d1b3e",
              fontSize: 18,
              fontWeight: 700,
              padding: "10px 24px",
              borderRadius: 8,
              display: "flex",
              letterSpacing: "0.3px",
            }}
          >
            hdm.edu.gh
          </div>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 18,
              margin: 0,
            }}
          >
            Koforidua, Eastern Region, Ghana
          </p>
        </div>
      </div>
    ),
    size
  );
}