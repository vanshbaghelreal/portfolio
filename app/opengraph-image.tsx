import { ImageResponse } from "next/og";

export const alt = "Vansh Baghel — Developer & Creative Technologist";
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
          background: "#090909",
          color: "#F4F4F0",
          padding: "52px 64px",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-110px",
            top: "-150px",
            width: "500px",
            height: "500px",
            borderRadius: "999px",
            background: "#2859FF",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "190px",
            top: "250px",
            width: "190px",
            height: "190px",
            borderRadius: "999px",
            border: "1px solid #3a3a3a",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "19px",
            letterSpacing: "0.12em",
            color: "#d8d8d2",
          }}
        >
          <span>VB® / PORTFOLIO 2026</span>
          <span>INDEPENDENT DEVELOPER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: "158px",
              fontWeight: 700,
              letterSpacing: "-0.065em",
              lineHeight: 0.86,
            }}
          >
            VANSH
          </span>
          <span
            style={{
              fontSize: "158px",
              fontWeight: 700,
              letterSpacing: "-0.065em",
              lineHeight: 0.86,
              display: "flex",
            }}
          >
            BAGHEL<span style={{ color: "#8da3ff" }}>.</span>
          </span>
          <span
            style={{
              marginTop: "28px",
              fontSize: "30px",
              color: "#d8d8d2",
            }}
          >
            Engineering ideas into reality.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "17px",
            letterSpacing: "0.1em",
            color: "#a5a5a0",
          }}
        >
          <span>SOFTWARE / SECURITY / CREATIVE TECHNOLOGY</span>
          <span>VANSHBAGHEL.DEV</span>
        </div>
      </div>
    ),
    size,
  );
}
