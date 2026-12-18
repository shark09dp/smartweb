import { ImageResponse } from "next/og";

export const alt = "Summa ERP: ERP para obras, arquitetura e gestão empresarial";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: 72,
          background: "#0F172A",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 100 100">
            <polygon points="50,3 90.7,26.5 90.7,73.5 50,97 9.3,73.5 9.3,26.5" fill="none" stroke="#475569" strokeWidth="1.2" />
            <circle cx="9.3" cy="26.5" r="3.2" fill="#00A8E8" />
            <circle cx="90.7" cy="26.5" r="3.2" fill="#FFFFFF" />
            <polygon points="80,30 50,12.68 20,30 20,46 60,69.09 60,59.09 30,41.77 30,34.23 50,22.68 80,40" fill="#00A8E8" />
            <polygon points="20,70 50,87.32 80,70 80,54 40,30.91 40,40.91 70,58.23 70,65.77 50,77.32 20,60" fill="#FFFFFF" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, letterSpacing: -0.8 }}>
            Summa<span style={{ color: "#00A8E8", marginLeft: 10 }}>ERP</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>A margem de cada obra em tempo real.</div>
          <div style={{ fontSize: 30, color: "#7DD3FC" }}>Gestão empresarial, obras e arquitetura num só sistema.</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#b9bfc9" }}>
          {["Orçamento SINAPI", "Curva S", "Diário de obra", "Centros de custo", "Portal do cliente"].map((t) => (
            <div key={t} style={{ padding: "8px 16px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 999 }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
