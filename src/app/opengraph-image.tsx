import { ImageResponse } from "next/og";

export const alt = "CODA: software, web design, AI and performance marketing studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SIX = ["#2b59ff", "#ff4b2b", "#12b886", "#7b5cff", "#ff4fa0", "#ffb21e"];

/** The picture shown when a CODA link is shared: the six lines, the name and what we do. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#090c17", color: "#eef1f7", padding: "70px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 230, fontWeight: 900, lineHeight: 0.9, letterSpacing: -8 }}>
            CODA
            <div style={{ width: 44, height: 44, borderRadius: 22, background: "#ff4b2b", marginLeft: 10, marginBottom: 30 }} />
          </div>
          <div style={{ marginTop: 34, fontSize: 48, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
            Software, web design, AI and performance marketing, built as one network.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 26 }}>
            {SIX.map((c) => (
              <div key={c} style={{ height: 10, width: "100%", background: c, borderRadius: 5 }} />
            ))}
          </div>
          <div style={{ fontSize: 30, opacity: 0.8 }}>citizenofdigitalage.com</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
