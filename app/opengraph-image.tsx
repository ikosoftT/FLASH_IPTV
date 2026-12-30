import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Flash 4K IPTV — Your world. In a new frame.";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#0c0d0f",
        color: "#efeff1",
        padding: "65px 75px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 35,
          letterSpacing: -2,
        }}
      >
        <span>flash4k ↗</span>
        <span style={{ color: "#8b8b92", fontSize: 13, letterSpacing: 3 }}>
          THE NEXT FRAME.
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 95,
          letterSpacing: -6,
          lineHeight: 1.05,
        }}
      >
        <span>Your world.</span>
        <span style={{ color: "#85858c" }}>In a new frame.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #33343a",
          paddingTop: 25,
          fontSize: 16,
          color: "#9d9da5",
        }}
      >
        <span>Live TV. Films & series. A whole world to discover.</span>
        <span>FLASH 4K IPTV</span>
      </div>
    </div>,
    size,
  );
}
