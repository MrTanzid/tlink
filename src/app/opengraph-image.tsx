import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "TLink | Fast, Free URL Shortener & Vector QR Code Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#152e40",
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(206, 255, 82, 0.16), transparent 45%), radial-gradient(circle at 10% 90%, rgba(248, 249, 243, 0.06), transparent 45%)",
          color: "#f8f9f3",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand Mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#f8f9f3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "36px", height: "36px" }}
            >
              <path
                d="M6 7.5C6 6.67157 6.67157 6 7.5 6H24.5C25.3284 6 26 6.67157 26 7.5V10C26 10.5523 25.5523 11 25 11H7C6.44772 11 6 10.5523 6 10V7.5Z"
                fill="#152e40"
              />
              <path
                d="M13.5 12C13.5 11.4477 13.9477 11 14.5 11H17.5C18.0523 11 18.5 11.4477 18.5 12V21C18.5 22.6569 17.1569 24 15.5 24H15C13.8954 24 13 23.1046 13 22V12Z"
                fill="#152e40"
              />
              <circle cx="22" cy="18" r="2.8" fill="#ceff52" />
            </svg>
          </div>
          <span
            style={{
              fontSize: "38px",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              fontFamily: "monospace",
            }}
          >
            TLink
          </span>
          <span
            style={{
              marginLeft: "12px",
              padding: "6px 14px",
              borderRadius: "999px",
              backgroundColor: "rgba(206, 255, 82, 0.15)",
              color: "#ceff52",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "monospace",
              border: "1px solid rgba(206, 255, 82, 0.3)",
            }}
          >
            tlink.bond
          </span>
        </div>

        {/* Central Pitch */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: 0,
              maxWidth: "960px",
            }}
          >
            Shorten links. Generate vector QR codes. Track every click.
          </h1>
          <p
            style={{
              fontSize: "24px",
              color: "#c6d4dc",
              margin: 0,
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            100% free with zero tracking cookies, sub-100ms edge routing, and no subscription paywalls.
          </p>
        </div>

        {/* Highlights Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            fontSize: "18px",
            color: "#c6d4dc",
            fontFamily: "monospace",
            borderTop: "1px solid rgba(248, 249, 243, 0.16)",
            paddingTop: "28px",
            width: "100%",
          }}
        >
          <span>Sub-100ms Redirects</span>
          <span>•</span>
          <span>Zero Cookie Telemetry</span>
          <span>•</span>
          <span>Free Vector SVG QR</span>
          <span>•</span>
          <span>100% Free Forever</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
