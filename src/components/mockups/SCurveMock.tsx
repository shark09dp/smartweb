import { Kpi, MockFrame } from "./MockFrame";

const planned = [0, 4, 10, 19, 31, 45, 60, 74, 86, 95, 100];
const actual = [0, 3, 8, 16, 27, 38, 49, 57];

function path(values: number[], w: number, h: number, steps: number) {
  return values.map((v, i) => `${i === 0 ? "M" : "L"}${(i / steps) * w},${h - (v / 100) * h}`).join(" ");
}

export function SCurveMock() {
  const w = 560;
  const h = 180;
  const steps = planned.length - 1;
  return (
    <MockFrame crumb="OBRA-07" title="Curva S · previsto x realizado">
      <div className="grid grid-cols-3 gap-2.5">
        <Kpi label="Previsto até hoje" value="74%" />
        <Kpi label="Realizado" value="57%" hint="17 p.p. abaixo" tone="risk" />
        <Kpi label="Custo final projetado" value="R$ 1,26 mi" hint="+1,6% sobre o estimado" tone="signal" />
      </div>
      <svg viewBox={`0 0 ${w} ${h + 20}`} className="mt-4 w-full" role="img" aria-label="Gráfico de Curva S com previsto e realizado">
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1="0" x2={w} y1={h - (g / 100) * h} y2={h - (g / 100) * h} stroke="#e4e4e0" strokeDasharray="3 4" />
            <text x={w - 2} y={h - (g / 100) * h - 3} textAnchor="end" className="fill-ink-400 font-mono" fontSize="9">{g}%</text>
          </g>
        ))}
        <path d={path(planned, w, h, steps)} fill="none" stroke="#a5b0fc" strokeWidth="2.5" strokeDasharray="6 5" />
        <path d={`${path(actual, w, h, steps)} L${((actual.length - 1) / steps) * w},${h} L0,${h} Z`} fill="url(#sgrad)" />
        <path d={path(actual, w, h, steps)} fill="none" stroke="#4f46e5" strokeWidth="2.5" />
        <circle cx={((actual.length - 1) / steps) * w} cy={h - (actual[actual.length - 1] / 100) * h} r="4" fill="#4f46e5" />
        <defs>
          <linearGradient id="sgrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="mt-1 flex gap-4 text-[11px] text-ink-500">
        <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 border-t-2 border-dashed border-brand-300" /> Previsto (linha de base)</span>
        <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 bg-brand-600" /> Realizado</span>
      </div>
    </MockFrame>
  );
}
