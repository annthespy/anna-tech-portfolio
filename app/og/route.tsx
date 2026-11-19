import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050506",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 28,
            letterSpacing: 4,
            color: "#ff3b6b",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 16,
              backgroundColor: "#ff3b6b",
              marginRight: 18,
            }}
          />
          LEAD SOFTWARE ENGINEER
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            Anna Makagonov
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 34,
              lineHeight: 1.35,
              color: "#a9a9b2",
            }}
          >
            Building the software behind unforgettable live experiences.
          </div>
        </div>
        <div style={{ fontSize: 26, letterSpacing: 1, color: "#8d8d96" }}>
          annthe.dev
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
