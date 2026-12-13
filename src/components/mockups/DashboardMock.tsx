import { AlertTriangle } from "lucide-react";
import { Bar, Kpi, MockFrame } from "./MockFrame";

const stages = [
  { name: "Fundação", pct: 100, tone: "ok" as const },
  { name: "Supraestrutura", pct: 92, tone: "ok" as const },
  { name: "Alvenaria", pct: 58, tone: "risk" as const, late: 6 },
  { name: "Instalações elétricas", pct: 34, tone: "brand" as const },
  { name: "Revestimentos", pct: 12, tone: "brand" as const },
];

export function DashboardMock() {
  return (
    <MockFrame crumb="Obras" title="OBRA-07 · Residencial Jardins · Raio-X">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi label="Valor contratado" value="R$ 1,48 mi" hint="com BDI" />
        <Kpi label="Custo realizado" value="R$ 812 mil" hint="65,5% do estimado" tone="signal" />
        <Kpi label="Avanço físico" value="61%" hint="ponderado por etapa" />
        <Kpi label="Margem projetada" value="18,4%" hint="dentro da meta" tone="ok" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold text-ink-700">Avanço por etapa</p>
          <ul className="mt-2.5 space-y-2.5">
            {stages.map((s) => (
              <li key={s.name}>
                <div className="mb-1 flex items-center justify-between text-[12px]">
                  <span className="text-ink-700">{s.name}</span>
                  <span className="flex items-center gap-2 font-mono tabular-nums text-ink-500">
                    {s.late && <span className="rounded bg-red-50 px-1.5 text-[10px] font-medium text-red-600">{s.late} dias de atraso</span>}
                    {s.pct}%
                  </span>
                </div>
                <Bar value={s.pct} tone={s.tone} />
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2.5 lg:col-span-2">
          <p className="text-xs font-semibold text-ink-700">Composição do custo</p>
          {[
            ["Equipe e alocações", "R$ 318 mil", 39],
            ["Medições de empreiteiros", "R$ 296 mil", 36],
            ["Despesas do centro de custo", "R$ 198 mil", 25],
          ].map(([label, val, pct]) => (
            <div key={label as string} className="rounded-lg bg-paper p-2.5">
              <div className="flex justify-between gap-3 text-[12px]">
                <span className="text-ink-600">{label}</span>
                <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-ink-900">{val}</span>
              </div>
              <div className="mt-1.5">
                <Bar value={pct as number} />
              </div>
            </div>
          ))}
          <div className="flex gap-2 rounded-lg border border-red-100 bg-red-50 p-2.5 text-[12px] text-red-700">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Alvenaria passou do prazo previsto e está com 58% concluída.
          </div>
        </div>
      </div>
    </MockFrame>
  );
}
