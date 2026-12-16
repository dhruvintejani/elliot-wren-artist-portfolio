import { ImageResponse } from "next/og";

export const alt = "Elliot Wren — Singer, Performer & Storyteller";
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
          padding: "62px 72px",
          background: "linear-gradient(125deg, #2a2b26 0%, #171814 72%, #11120f 100%)",
          color: "#eee9df",
          fontFamily: "Georgia, serif",
          position: "relative"
        }}
      >
        <div style={{ position: "absolute", right: 72, top: 60, width: 1, height: 510, background: "rgba(238,233,223,.18)" }}/>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: -3 }}>EW<span style={{ color: "#c98260" }}>.</span></div>
          <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, letterSpacing: 4, color: "#b6b1a7" }}>INDEPENDENT ARTIST · LONDON / EVERYWHERE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: 8 }}>
          <div style={{ fontSize: 132, lineHeight: .88, letterSpacing: -8 }}>Elliot</div>
          <div style={{ fontSize: 132, lineHeight: .9, letterSpacing: -8, fontStyle: "italic", color: "#c98260" }}>Wren.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid rgba(238,233,223,.25)", paddingTop: 22 }}>
          <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, letterSpacing: 3, color: "#d6d0c5" }}>SINGER  ·  LIVE PERFORMER  ·  STORYTELLER</div>
          <div style={{ fontFamily: "Arial, sans-serif", fontSize: 11, letterSpacing: 2, color: "#b6b1a7" }}>MUSIC MADE TO MOVE YOU.</div>
        </div>
        <div style={{ position: "absolute", right: 72, top: 285, width: 4, height: 62, background: "#b66b4c" }}/>
      </div>
    ),
    { ...size }
  );
}