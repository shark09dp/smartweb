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
          background: "#0b0e13",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#4f46e5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 700 }}>
            Σ
          </div>
          <div style={{ fontSize: 36, fontWeight: 600 }}>Summa ERP</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>A margem de cada obra em tempo real.</div>
          <div style={{ fontSize: 30, color: "#a5b0fc" }}>Gestão empresarial, obras e arquitetura num só sistema.</div>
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
