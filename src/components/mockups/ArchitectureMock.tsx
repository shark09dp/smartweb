import { Bar, Kpi, MockFrame } from "./MockFrame";

const phases = [
  { name: "Levantamento", status: "Entregue", pct: 100, tone: "ok" as const },
  { name: "Estudo preliminar", status: "Entregue", pct: 100, tone: "ok" as const },
  { name: "Anteprojeto", status: "Em revisão com o cliente", pct: 80, tone: "brand" as const },
  { name: "Projeto legal", status: "Em andamento", pct: 35, tone: "brand" as const },
  { name: "Projeto executivo", status: "Não iniciado", pct: 0, tone: "brand" as const },
];

export function ArchitectureMock() {
  return (
    <MockFrame crumb="Projetos" title="PROJ-12 · Casa Lago · fases do projeto">
      <div className="grid grid-cols-3 gap-2.5">
        <Kpi label="Honorários contratados" value="R$ 84 mil" />
        <Kpi label="Recebido" value="R$ 42 mil" hint="50% do total" tone="ok" />
        <Kpi label="Próxima entrega" value="12 dias" hint="anteprojeto" tone="signal" />
      </div>
      <ul className="mt-4 space-y-3">
        {phases.map((p, i) => (
          <li key={p.name} className="grid grid-cols-[22px_1fr] gap-3">
            <span
              className={`mt-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-full font-mono text-[10px] ${
                p.pct === 100 ? "bg-green-500 text-white" : p.pct > 0 ? "bg-brand-600 text-white" : "bg-ink-950/5 text-ink-500"
              }`}
            >
              {i + 1}
            </span>
            <div>
              <div className="mb-1 flex justify-between text-[12px]">
                <span className="font-medium text-ink-800">{p.name}</span>
                <span className="text-ink-500">{p.status}</span>
              </div>
              <Bar value={p.pct} tone={p.tone} />
            </div>
          </li>
        ))}
      </ul>
    </MockFrame>
  );
}
